module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: '허용되지 않은 요청입니다.' });
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = process.env;
  const token = /^Bearer (.+)$/.exec(req.headers.authorization || '')?.[1];
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return res.status(503).json({ error: '관리자 기능 설정 전입니다.' });
  if (!token) return res.status(401).json({ error: '로그인이 필요합니다.' });
  try {
    const headers = { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${token}` };
    const userResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers });
    if (!userResponse.ok) return res.status(401).json({ error: '로그인을 다시 해주세요.' });
    const user = await userResponse.json();
    const adminResponse = await fetch(`${SUPABASE_URL}/rest/v1/admin_users?user_id=eq.${encodeURIComponent(user.id)}&select=user_id`, { headers });
    if (!adminResponse.ok || !(await adminResponse.json()).length) return res.status(403).json({ error: '관리자 권한이 없습니다.' });
    const dataResponse = await fetch(`${SUPABASE_URL}/rest/v1/applications?select=id,name,phone,email,created_at&order=created_at.desc&limit=500`, { headers });
    if (!dataResponse.ok) throw new Error('database error');
    res.status(200).json({ applications: await dataResponse.json() });
  } catch {
    res.status(502).json({ error: '신청 목록을 불러오지 못했습니다.' });
  }
};