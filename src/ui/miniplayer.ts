import { episodeById, type Episode } from '../data/podcast';
import { esc } from './html';

// Persistent mini player: one <audio> element that lives in document.body,
// outside the SPA root, so navigating between pages never destroys it while
// it is playing. State survives reloads in localStorage. The episode page's
// main player and this bar share state through recordPlayback(): whichever
// one is sounding is the one recorded as playing, and when the main player
// is destroyed by a route change this bar resumes from the saved position.

export interface MiniPlayerState {
  episodeId: string;
  time: number;
  playing: boolean;
  minimized: boolean;
  closed: boolean;
}

const KEY = 'qntdesk.miniplayer.v1';

export function loadMiniState(): MiniPlayerState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<MiniPlayerState>;
    if (typeof parsed.episodeId !== 'string' || !episodeById(parsed.episodeId)) return null;
    return {
      episodeId: parsed.episodeId,
      time: Number.isFinite(parsed.time) ? Math.max(0, parsed.time ?? 0) : 0,
      playing: parsed.playing === true,
      minimized: parsed.minimized === true,
      closed: parsed.closed === true,
    };
  } catch {
    return null;
  }
}

export function saveMiniState(state: MiniPlayerState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable — player still works for the session */
  }
}

export function clearMiniState(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

/** Called by the episode page's main player whenever playback state changes. */
export function recordPlayback(episodeId: string, time: number, playing: boolean): void {
  const prev = loadMiniState();
  saveMiniState({
    episodeId,
    time,
    playing,
    minimized: prev?.minimized ?? false,
    closed: false,
  });
}

function fmtTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

let mounted = false;

function bar(): HTMLElement | null {
  return document.getElementById('mini-player');
}

function miniAudio(): HTMLAudioElement | null {
  return bar()?.querySelector<HTMLAudioElement>('audio') ?? null;
}

/** Pause the mini player's own audio (used when the main player takes over). */
export function pauseMiniPlayerAudio(): void {
  const audio = miniAudio();
  if (audio && !audio.paused) audio.pause();
}

/** Show the bar for an episode (called when playback starts on a podcast page). */
export function showMiniEpisode(ep: Episode): void {
  const el = bar();
  if (!el) return;
  const audio = miniAudio();
  const title = el.querySelector<HTMLElement>('[data-mp-title]');
  if (title) {
    title.innerHTML = `<a href="/podcast/${esc(ep.id)}">Ep ${String(ep.n).padStart(2, '0')} · ${esc(ep.title)}</a>`;
  }
  if (audio && audio.dataset.episode !== ep.id) {
    audio.dataset.episode = ep.id;
    audio.src = ep.audioSrc;
  }
  el.hidden = false;
  el.classList.remove('is-closed');
  const state = loadMiniState();
  if (state) saveMiniState({ ...state, episodeId: ep.id, closed: false });
}

function paint(el: HTMLElement, audio: HTMLAudioElement, state: MiniPlayerState | null): void {
  const play = el.querySelector<HTMLButtonElement>('[data-mp-play]');
  const time = el.querySelector<HTMLElement>('[data-mp-time]');
  const seek = el.querySelector<HTMLInputElement>('[data-mp-seek]');
  const playing = !audio.paused;
  if (play) {
    play.textContent = playing ? 'Pause' : 'Play';
    play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  }
  if (time) {
    const dur = audio.duration || 0;
    time.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(dur)}`;
  }
  if (seek && audio.duration) {
    seek.value = String(Math.round((audio.currentTime / audio.duration) * 1000));
  }
  el.classList.toggle('is-min', state?.minimized === true);
}

export function mountMiniPlayer(): void {
  if (mounted || typeof document === 'undefined') return;
  mounted = true;
  const el = document.createElement('div');
  el.id = 'mini-player';
  el.className = 'mini-player';
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', 'Podcast mini player');
  el.hidden = true;
  el.innerHTML = `
    <audio preload="metadata"></audio>
    <button type="button" class="mp-play" data-mp-play aria-label="Play">Play</button>
    <span class="mp-title" data-mp-title></span>
    <input type="range" min="0" max="1000" value="0" data-mp-seek aria-label="Seek" />
    <span class="mono mp-time" data-mp-time>0:00 / —</span>
    <button type="button" class="mp-btn" data-mp-min aria-label="Minimise player">–</button>
    <button type="button" class="mp-btn" data-mp-close aria-label="Close player">✕</button>`;
  document.body.appendChild(el);
  const audio = el.querySelector<HTMLAudioElement>('audio');
  const play = el.querySelector<HTMLButtonElement>('[data-mp-play]');
  const seek = el.querySelector<HTMLInputElement>('[data-mp-seek]');
  if (!audio || !play || !seek) return;

  const saved = loadMiniState();
  if (saved && !saved.closed) {
    const ep = episodeById(saved.episodeId);
    if (ep) {
      audio.dataset.episode = ep.id;
      audio.src = ep.audioSrc;
      const title = el.querySelector<HTMLElement>('[data-mp-title]');
      if (title) {
        title.innerHTML = `<a href="/podcast/${esc(ep.id)}">Ep ${String(ep.n).padStart(2, '0')} · ${esc(ep.title)}</a>`;
      }
      el.hidden = false;
      // Never autoplay on load: browsers block it without a gesture, and a
      // returning visitor gets the paused bar with the episode remembered.
      if (saved.playing) saveMiniState({ ...saved, playing: false });
    }
  }
  paint(el, audio, loadMiniState());

  play.addEventListener('click', () => {
    const state = loadMiniState();
    if (!state) return;
    if (audio.paused) {
      // Take over from any main player on the page.
      const main = document.querySelector<HTMLAudioElement>('[data-player] audio');
      if (main && !main.paused) main.pause();
      if (!audio.src) {
        const ep = episodeById(state.episodeId);
        if (!ep) return;
        audio.dataset.episode = ep.id;
        audio.src = ep.audioSrc;
      }
      if (audio.currentTime === 0 && state.time > 0) audio.currentTime = state.time;
      void audio.play().catch(() => {
        saveMiniState({ ...state, playing: false });
        paint(el, audio, loadMiniState());
      });
      saveMiniState({ ...state, playing: true, closed: false });
    } else {
      audio.pause();
      saveMiniState({ ...state, playing: false });
    }
    paint(el, audio, loadMiniState());
  });

  seek.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
  });

  el.querySelector('[data-mp-min]')?.addEventListener('click', () => {
    const state = loadMiniState();
    if (!state) return;
    const next = { ...state, minimized: !state.minimized };
    saveMiniState(next);
    paint(el, audio, next);
  });

  el.querySelector('[data-mp-close]')?.addEventListener('click', () => {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    clearMiniState();
    el.hidden = true;
    el.classList.add('is-closed');
  });

  let lastSaved = 0;
  audio.addEventListener('timeupdate', () => {
    const state = loadMiniState();
    if (state && !audio.paused && Date.now() - lastSaved > 1000) {
      lastSaved = Date.now();
      saveMiniState({ ...state, time: audio.currentTime, playing: true });
    }
    paint(el, audio, loadMiniState());
  });
  audio.addEventListener('loadedmetadata', () => paint(el, audio, loadMiniState()));
  audio.addEventListener('play', () => paint(el, audio, loadMiniState()));
  audio.addEventListener('pause', () => paint(el, audio, loadMiniState()));
  audio.addEventListener('ended', () => {
    const state = loadMiniState();
    if (state) saveMiniState({ ...state, playing: false, time: 0 });
    paint(el, audio, loadMiniState());
  });
}

/**
 * After every route change: if something was playing when the last page
 * unmounted, resume it here from the saved position. Called from the app
 * shell after each render.
 */
export function resumeMiniPlayerIfPlaying(): void {
  const el = bar();
  const audio = miniAudio();
  const state = loadMiniState();
  if (!el || !audio || !state || state.closed || !state.playing) return;
  const ep = episodeById(state.episodeId);
  if (!ep) return;
  // The episode page's main player mounts paused; this bar is the one that
  // keeps the sound going across the navigation.
  const main = document.querySelector<HTMLAudioElement>('[data-player] audio');
  if (main && !main.paused) return;
  showMiniEpisode(ep);
  if (audio.dataset.episode !== ep.id || !audio.src) {
    audio.dataset.episode = ep.id;
    audio.src = ep.audioSrc;
  }
  if (state.time > 0 && Math.abs(audio.currentTime - state.time) > 2) {
    try {
      audio.currentTime = state.time;
    } catch {
      /* metadata not loaded yet; seek below */
    }
  }
  const playFrom = (): void => {
    if (state.time > 0 && Math.abs(audio.currentTime - state.time) > 2) {
      try {
        audio.currentTime = state.time;
      } catch {
        /* ignore */
      }
    }
    void audio.play().catch(() => {
      saveMiniState({ ...state, playing: false });
    });
  };
  if (audio.readyState >= 1) playFrom();
  else audio.addEventListener('loadedmetadata', playFrom, { once: true });
}
