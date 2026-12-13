module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: '허용되지 않은 요청입니다.' });
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, PRIVACY_NOTICE_READY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || PRIVACY_NOTICE_READY !== 'true') {
    return res.status(503).json({ error: '신청 접수 준비 중입니다. 개인상담 링크를 이용해 주세요.' });
  }
  const { name, phone, email, consent } = req.body || {};
  if (!consent || typeof name !== 'string' || typeof phone !== 'string' || typeof email !== 'string' ||
      !name.trim() || name.length > 100 || !/^[0-9+()\-\s]{7,25}$/.test(phone) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ error: '신청 정보를 확인해 주세요.' });
  }
  try {
    const upstream = await fetch(`${SUPABASE_URL}/rest/v1/applications`, {
      method: 'POST',
      headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ name: name.trim(), phone: phone.trim(), email: email.trim().toLowerCase(), privacy_consent: true })
    });
    if (!upstream.ok) throw new Error('database error');
    return res.status(201).json({ ok: true });
  } catch {
    return res.status(502).json({ error: '일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' });
  }
};

