// Lee las notas publicadas desde la API del dev-blog.
function sourceUrl(q) {
  let u = String(q || process.env.BLOG_URL || '').trim().replace(/\/+$/, '');
  if (!u) { const e = new Error('Falta la dirección del blog (?source=https://tu-blog.vercel.app o la variable BLOG_URL)'); e.status = 400; throw e; }
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  let parsed;
  try { parsed = new URL(u); } catch { const e = new Error('Dirección del blog no válida'); e.status = 400; throw e; }
  return parsed.origin;
}

async function getJSON(url) {
  let r;
  try {
    r = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(10000) });
  } catch {
    const e = new Error('No se pudo conectar con el blog en ' + new URL(url).origin); e.status = 502; throw e;
  }
  if (!r.ok) { const e = new Error(`El blog respondió ${r.status} en ${url}`); e.status = 502; throw e; }
  return r.json();
}

// Absolutiza rutas como /img/... o /uploads/... para que funcionen fuera del blog
const abs = (origin, u) => (u && u.startsWith('/') && !u.startsWith('//') ? origin + u : u);

async function loadBlog(source, { full = true } = {}) {
  const origin = sourceUrl(source);
  const [settings, list] = await Promise.all([
    getJSON(origin + '/api/settings').catch(() => ({})),
    getJSON(origin + '/api/posts')
  ]);
  const posts = Array.isArray(list) ? list.filter((p) => !p.status || p.status === 'published') : [];
  const detailed = full
    ? await Promise.all(posts.map((p) => getJSON(origin + '/api/posts/' + encodeURIComponent(p.slug || p.id)).catch(() => p)))
    : posts;
  for (const p of detailed) {
    p.cover = abs(origin, p.cover);
    p.author = p.author || settings.author;
    if (p.content) p.content = p.content.replace(/\]\((\/[^)\s]+)\)/g, (m, u) => '](' + origin + u + ')');
  }
  settings.avatar = abs(origin, settings.avatar);
  return { origin, settings, posts: detailed };
}

module.exports = { loadBlog, sourceUrl };
