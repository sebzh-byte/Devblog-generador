// GET /api/preview?source=...            -> vista previa de la portada estática
// GET /api/preview?source=...&slug=hola  -> vista previa de una nota estática
const { loadBlog } = require('../lib/blog');
const { indexPage, postPage } = require('../lib/templates');
const { cors, fail } = require('../lib/http');

module.exports = async (req, res) => {
  cors(res);
  try {
    const { settings, posts, origin } = await loadBlog(req.query.source, { full: !!req.query.slug });
    const src = encodeURIComponent(req.query.source || origin);
    let html;
    if (req.query.slug) {
      const p = posts.find((x) => x.slug === req.query.slug);
      if (!p) return res.status(404).json({ error: 'No existe esa nota' });
      html = postPage(p, { siteTitle: settings.title, home: `/api/preview?source=${src}`, back: `/api/preview?source=${src}` });
    } else {
      html = indexPage(settings, posts, { linkPrefix: `/api/preview?source=${src}&slug=`, home: `/api/preview?source=${src}` })
        .replace(/(slug=[^"]+)\.html"/g, '$1"');
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(html);
  } catch (e) { fail(res, e); }
};
