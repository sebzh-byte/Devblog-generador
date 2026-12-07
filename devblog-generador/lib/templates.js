// Plantillas HTML de las páginas estáticas (estilo vinilo del dev-blog).
const { renderMD } = require('./md');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const okUrl = (u) => (/^\s*(javascript|data|vbscript):/i.test(u || '') ? '' : u || '');
const fmtDate = (iso) => {
  if (!iso) return '';
  try { return new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Mexico_City' }).format(new Date(iso)); } catch { return ''; }
};
const minutes = (text) => Math.max(1, Math.round(String(text || '').split(/\s+/).filter(Boolean).length / 200));

const CSS = `:root{--cream:#fffaf0;--cream2:#fcf4e4;--cream3:#f5e9d2;--blue:#4a6fa8;--blued:#33507f;--ink:#243a61;--soft:#5d7196;--bluel:#dbe6f6;--butter:#f6d97a;--rose:#f1a5b3;--line:rgba(36,58,97,.14)}
*{box-sizing:border-box}body{margin:0;font-family:Nunito,system-ui,sans-serif;color:var(--ink);background:var(--cream);background-image:radial-gradient(#efe2c9 1.6px,transparent 1.6px);background-size:22px 22px;line-height:1.7;font-size:17px}
a{color:var(--blued)}img,video,iframe{max-width:100%}
.top{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px clamp(16px,4vw,40px);background:var(--blue);color:#fff}
.top a{color:#fff;text-decoration:none;font-weight:700}.brand{display:flex;align-items:center;gap:12px}
.brand b{font-family:Marcellus,serif;font-weight:400;font-size:22px}
.vinyl{width:38px;height:38px;border-radius:50%;background:repeating-radial-gradient(circle,#1f2a40 0 2px,#2c3b58 2px 4px);position:relative;flex:none}
.vinyl:after{content:'';position:absolute;inset:12px;border-radius:50%;background:var(--rose);box-shadow:inset 0 0 0 4px var(--butter)}
main{max-width:860px;margin:0 auto;padding:32px clamp(16px,4vw,28px) 48px}
h1,h2,h3,h4{font-family:Quicksand,sans-serif;line-height:1.25}h1{font-size:clamp(30px,5vw,44px);margin:6px 0 8px}
.lead{color:var(--soft);font-size:19px;margin:0 0 10px}.meta{color:var(--soft);font-size:15px;font-weight:700}
.tag{display:inline-block;background:var(--bluel);color:var(--blued);font-weight:800;font-size:13px;padding:2px 12px;border-radius:99px;margin-right:6px}
.cover{width:100%;border-radius:22px;margin:18px 0;background:var(--bluel);max-height:420px;object-fit:cover}
article.post{background:#fff;border:1.5px solid var(--line);border-radius:26px;padding:clamp(18px,4vw,40px);box-shadow:0 12px 30px rgba(51,80,127,.08)}
pre{background:#22324f;color:#f3ead6;padding:14px 16px;border-radius:14px;overflow:auto;font-size:14px}code{background:var(--bluel);padding:1px 6px;border-radius:6px;font-size:.9em}pre code{background:none;padding:0}
blockquote{margin:16px 0;padding:10px 18px;border-left:5px solid var(--blue);background:var(--cream2);border-radius:0 14px 14px 0}
.callout{margin:18px 0;padding:14px 18px;border-radius:16px;background:var(--butter)}.callout-pensamiento{background:var(--bluel)}.callout-label{display:block;font-weight:800;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.embed{position:relative;padding-top:56.25%}.embed iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;margin-top:22px}
.card{display:block;background:#fff;border:1.5px solid var(--line);border-radius:22px;overflow:hidden;text-decoration:none;color:var(--ink);box-shadow:0 10px 24px rgba(51,80,127,.08);transition:transform .15s}
.card:hover{transform:translateY(-3px)}.card img{width:100%;height:150px;object-fit:cover;background:var(--bluel);display:block}.card div{padding:14px 16px}
.card h2{font-size:19px;margin:6px 0}.card p{margin:0 0 8px;color:var(--soft);font-size:15px}
.hero{display:flex;gap:18px;align-items:center}.hero .avatar{width:84px;height:84px;border-radius:50%;object-fit:cover;background:var(--bluel);border:3px solid #fff;box-shadow:0 6px 16px rgba(51,80,127,.2)}
.back{display:inline-block;margin-bottom:14px;font-weight:700;text-decoration:none}
footer{text-align:center;color:var(--soft);font-size:14px;padding:24px;font-weight:700}`;

function layout({ title, description, body, siteTitle = 'Mi dev-blog', home = 'index.html', cssHref = null }) {
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description || '')}">
<meta name="generator" content="devblog-generador">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@500;700;800&family=Quicksand:wght@600;700&display=swap" rel="stylesheet">
${cssHref ? `<link rel="stylesheet" href="${cssHref}">` : `<style>${CSS}</style>`}
</head>
<body>
<header class="top"><a class="brand" href="${home}"><span class="vinyl"></span><b>${esc(siteTitle)}</b></a><a href="${home}">Notas</a></header>
<main>
${body}
</main>
<footer>Página estática generada el ${esc(fmtDate(new Date().toISOString()))} · ${esc(siteTitle)}</footer>
</body>
</html>`;
}

// Una nota -> HTML
function postPage(p, opts = {}) {
  const tags = (p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
  const cover = okUrl(p.cover) ? `<img class="cover" src="${esc(okUrl(p.cover))}" alt="">` : '';
  const date = fmtDate(p.publishedAt || p.createdAt || new Date().toISOString());
  const body = `${opts.back ? `<a class="back" href="${opts.back}">← Volver a las notas</a>` : ''}
<article class="post">
${tags}
<h1>${esc(p.title)}</h1>
${p.excerpt ? `<p class="lead">${esc(p.excerpt)}</p>` : ''}
<div class="meta">${esc([p.author, date, minutes(p.content) + ' min de lectura'].filter(Boolean).join(' · '))}</div>
${cover}
${renderMD(p.content || '')}
</article>`;
  return layout({ title: `${p.title} · ${opts.siteTitle || 'Mi dev-blog'}`, description: p.excerpt, body, siteTitle: opts.siteTitle, home: opts.home, cssHref: opts.cssHref });
}

// Lista de notas -> HTML
function indexPage(settings, posts, opts = {}) {
  const s = settings || {};
  const avatar = okUrl(s.avatar);
  const cards = posts.map((p) => `<a class="card" href="${opts.linkPrefix || 'post/'}${encodeURIComponent(p.slug)}.html">
${okUrl(p.cover) ? `<img src="${esc(okUrl(p.cover))}" alt="">` : '<img alt="">'}
<div>${(p.tags || []).slice(0, 2).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
<h2>${esc(p.title)}</h2><p>${esc(p.excerpt || '')}</p>
<span class="meta">${esc(fmtDate(p.publishedAt || p.createdAt))}</span></div></a>`).join('\n');
  const body = `<section class="hero">${avatar ? `<img class="avatar" src="${esc(avatar)}" alt="">` : ''}
<div><h1>${esc(s.title || 'Mi dev-blog')}</h1><p class="lead">${esc(s.tagline || '')}</p>
<div class="meta">${esc(s.author || '')} · ${posts.length} notas</div></div></section>
${s.about ? `<p>${esc(s.about)}</p>` : ''}
<div class="grid">${cards || '<p>No hay notas publicadas.</p>'}</div>`;
  return layout({ title: s.title || 'Mi dev-blog', description: s.tagline, body, siteTitle: s.title, home: opts.home || 'index.html', cssHref: opts.cssHref });
}

module.exports = { CSS, esc, postPage, indexPage, layout };
