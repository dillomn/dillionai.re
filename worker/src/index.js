// Serves an ASCII cat to terminal clients; everyone else gets the normal site.
const CAT = String.raw`
   /\_/\
  ( o.o )   dillon
   > ^ <    i make computers do things.

  github   https://github.com/dillomn
  lab      https://aperturelabs.au
`;

const TERMINAL_UA = /^(curl|wget|httpie|xh|fetch|powershell)\b/i;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const ua = request.headers.get('user-agent') || '';
    if (url.pathname === '/' && TERMINAL_UA.test(ua)) {
      return new Response(CAT.slice(1) + '\n', {
        headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
      });
    }
    return fetch(request);
  },
};
