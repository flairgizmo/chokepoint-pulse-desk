export default async (req: Request): Promise<Response> => {
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405 });
  return Response.json({
    ok: true,
    endpoints: ['/api/markets', '/api/status'],
  });
};

export const config = {
  path: '/api/status',
};
