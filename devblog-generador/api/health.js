module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json({ ok: true, service: 'devblog-generador', defaultSource: process.env.BLOG_URL || null, time: new Date().toISOString() });
};
