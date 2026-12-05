// The site's few link glyphs, 24×24, drawn in currentColor: the top bar's, and the buttons' that share them.
const svg = (body: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
const line = (d: string) => svg(`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`);

export const ICONS = {
  // a shopping bag: the Store
  store: line("M5 8h14l-1.2 11.1A2 2 0 0 1 15.8 21H8.2a2 2 0 0 1-2-1.9L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8"),
  // an open book: the docs
  docs: line("M12 6.5C10.3 5.2 7.9 4.7 4 5v13.5c3.9-.3 6.3.2 8 1.5m0-13.5c1.7-1.3 4.1-1.8 8-1.5v13.5c-3.9-.3-6.3.2-8 1.5m0-13.5V20"),
  npm: svg(`<path fill="currentColor" d="M2 7h20v9h-10v1.5H7.5V16H2V7Zm1.6 1.6v5.8h2.3V10.2h1.5v4.2h1.4V8.6H3.6Zm6 0v7.3h2.4v-1.5h2.2V8.6H9.6Zm2.4 1.6h.8v2.6H12v-2.6Zm2.8-1.6v5.8h2.3v-4.2h1.4v4.2h1.4v-4.2h1.5v4.2h1.5V8.6h-8.1Z"/>`),
  discord: svg(`<path fill="currentColor" d="M19.3 5.3A16.7 16.7 0 0 0 15.2 4l-.5 1a15.4 15.4 0 0 0-5.4 0l-.5-1a16.6 16.6 0 0 0-4.1 1.3C2.1 9.2 1.4 13 1.8 16.7a16.8 16.8 0 0 0 5 2.5l1.1-1.7a10.9 10.9 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 10.8 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.7a16.7 16.7 0 0 0 5-2.5c.5-4.3-.7-8-2.9-11.4ZM8.9 14.4c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.2 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z"/>`),
  github: svg(`<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>`),
  play: svg(`<path fill="currentColor" d="M8 5.5v13l11-6.5z"/>`),
};
