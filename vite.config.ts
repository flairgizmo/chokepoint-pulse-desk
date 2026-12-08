import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vitest/config';

const port = Number(process.env.PORT) || 8080;

function writeJson(res: ServerResponse, status: number, body: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function writeText(res: ServerResponse, status: number, body: string, type: string): void {
  res.statusCode = status;
  res.setHeader('Content-Type', type);
  res.end(body);
}

function liveApis(): Plugin {
  const markets = (_req: IncomingMessage, res: ServerResponse): void => {
    void (async () => {
      const { fetchMarketsDirect } = await import('./src/modules/markets');
      writeJson(res, 200, await fetchMarketsDirect());
    })().catch((err) => writeJson(res, 502, { status: 'degraded', error: String(err) }));
  };

  // News river removed 2026-12-08 with src/modules/news.ts: /api/news and
  // /api/gnews no longer exist. The news page shows sourced filings only.

  const status = (_req: IncomingMessage, res: ServerResponse): void => {
    writeJson(res, 200, {
      ok: true,
      endpoints: ['/api/markets', '/api/status'],
    });
  };

  const mount = (server: { middlewares: { use: (path: string, fn: (req: IncomingMessage, res: ServerResponse) => void) => void } }) => {
    server.middlewares.use('/api/markets', markets);
    server.middlewares.use('/api/status', status);
  };

  return {
    name: 'qntdesk-live-apis',
    configureServer(server) {
      mount(server);
    },
    configurePreviewServer(server) {
      mount(server);
    },
  };
}

function securityHeaders(): Plugin {
  const apply = (res: ServerResponse): void => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  };
  return {
    name: 'qntdesk-security-headers',
    configureServer(server) {
      server.middlewares.use((_req, res, next) => {
        apply(res);
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((_req, res, next) => {
        apply(res);
        next();
      });
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: 'public',
  appType: 'spa',
  plugins: [securityHeaders(), liveApis()],
  server: {
    port,
    host: true,
    allowedHosts: true,
  },
  preview: {
    port,
    host: true,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    target: 'es2022',
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
