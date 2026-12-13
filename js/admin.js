const login = document.querySelector('#login-form');
const results = document.querySelector('#results');
const status = document.querySelector('#admin-status');
let accessToken = null;

login.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = '로그인 중입니다.';
  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;
  try {
    const configResponse = await fetch('/api/auth-config');
    if (!configResponse.ok) throw new Error('관리자 설정 전입니다.');
    const config = await configResponse.json();
    const response = await fetch(`${config.url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: config.publishableKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) throw new Error('이메일 또는 비밀번호를 확인해 주세요.');
    accessToken = (await response.json()).access_token;
    document.querySelector('#password').value = '';
    const listResponse = await fetch('/api/admin', { headers: { Authorization: `Bearer ${accessToken}` } });
    const data = await listResponse.json();
    if (!listResponse.ok) throw new Error(data.error);
    const tbody = document.querySelector('#rows');
    tbody.replaceChildren();
    for (const item of data.applications) {
      const tr = document.createElement('tr');
      for (const value of [new Date(item.created_at).toLocaleString('ko-KR'), item.name, item.phone, item.email]) {
        const td = document.createElement('td');
        td.textContent = value;
        tr.append(td);
      }
      tbody.append(tr);
    }
    document.querySelector('#count').textContent = `(${data.applications.length}건)`;
    login.hidden = true;
    results.hidden = false;
    status.textContent = '';
  } catch (error) {
    accessToken = null;
    status.textContent = error.message;
  }
});
document.querySelector('#logout').addEventListener('click', () => {
  accessToken = null;
  results.hidden = true;
  login.hidden = false;
  document.querySelector('#rows').replaceChildren();
  status.textContent = '로그아웃했습니다.';
});