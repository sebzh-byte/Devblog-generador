// POST /api/page  { title, content, excerpt?, author?, tags?, cover? }
//   -> regresa una página HTML estática completa (con ?download=1 se descarga)
const { postPage } = require('../lib/templates');
const { cors, body, slugify } = require('../lib/http');

module.exports = async (req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Usa POST con JSON { title, content }' });
  const b = body(req);
  if (!b) return res.status(400).json({ error: 'JSON inválido' });
  const title = String(b.title || '').trim().slice(0, 200);
  if (!title) return res.status(400).json({ error: 'El título es obligatorio' });
  const content = String(b.content || '').slice(0, 200000);
  const tags = Array.isArray(b.tags) ? b.tags : String(b.tags || '').split(',');
  const html = postPage({
    title, content,
    excerpt: String(b.excerpt || '').slice(0, 400),
    author: String(b.author || '').slice(0, 80),
    cover: String(b.cover || ''),
    tags: tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 8),
    publishedAt: new Date().toISOString()
  }, { siteTitle: b.siteTitle || 'Mi dev-blog' });
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (req.query.download) res.setHeader('Content-Disposition', `attachment; filename="${slugify(title)}.html"`);
  res.status(200).send(html);
};
