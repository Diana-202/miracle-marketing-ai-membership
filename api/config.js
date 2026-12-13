module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ applicationsOpen: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY && process.env.PRIVACY_NOTICE_READY === 'true') });
};