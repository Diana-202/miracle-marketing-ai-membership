const form = document.querySelector('#application-form');
const status = document.querySelector('#form-status');
const submit = form.querySelector('button[type="submit"]');
fetch('/api/config').then((r) => r.json()).then((config) => {
  if (config.applicationsOpen) {
    submit.disabled = false;
    submit.textContent = '멤버십 신청하기';
    status.textContent = '필수 항목과 개인정보 동의에 체크한 후 신청해 주세요.';
  }
}).catch(() => {});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  submit.disabled = true;
  status.textContent = '신청서를 전송하고 있습니다.';
  const data = new FormData(form);
  try {
    const response = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.get('name')?.trim(),
        phone: data.get('phone')?.trim(),
        email: data.get('email')?.trim(),
        consent: data.get('privacy-consent') === 'on'
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '신청을 접수하지 못했습니다.');
    form.reset();
    status.textContent = '신청이 접수되었습니다.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

