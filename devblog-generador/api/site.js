// GET /api/site?source=https://tu-blog.vercel.app
//   -> genera el blog completo como sitio estático y lo descarga en .zip
//      (index.html + post/<nombre>.html + style.css)
// GET /api/site?source=...&format=json  -> solo la lista de archivos que se generarían
const { loadBlog } = require('../lib/blog');
const { indexPage, postPage, CSS } = require('../lib/templates');
const { zip } = require('../lib/zip');
const { cors, fail } = require('../lib/http');

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Usa GET' });
  try {
    const { origin, settings, posts } = await loadBlog(req.query.source);
    const siteTitle = settings.title || 'Mi dev-blog';
    const files = [
      { path: 'index.html', content: indexPage(settings, posts, { cssHref: 'style.css' }) },
      { path: 'style.css', content: CSS },
      ...posts.map((p) => ({
        path: `post/${p.slug}.html`,
        content: postPage(p, { siteTitle, home: '../index.html', back: '../index.html', cssHref: '../style.css' })
      }))
    ];
    if (req.query.format === 'json') {
      return res.json({
        source: origin,
        generatedAt: new Date().toISOString(),
        posts: posts.length,
        files: files.map((f) => ({ path: f.path, bytes: Buffer.byteLength(f.content) }))
      });
    }
    const buf = zip(files);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="blog-estatico.zip"');
    res.setHeader('Content-Length', buf.length);
    res.status(200).send(buf);
  } catch (e) { fail(res, e); }
};
