# 미라클 마케팅 AI 사원 맴버십 모집

정적 모집 페이지와 Vercel 함수, Supabase 신청 저장 및 관리자 페이지입니다.

1. Supabase SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. Supabase Authentication에서 관리자 계정을 만들고, 해당 사용자의 UUID를 `admin_users`에 등록합니다.
3. Vercel 프로젝트의 Root Directory를 이 폴더로 지정합니다.
4. Vercel 환경 변수에 `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`를 등록합니다. 서비스 역할 키는 브라우저에 노출하지 않습니다.
5. 개인정보 안내의 운영자와 보유 기간을 확정해 `index.html`에 반영한 뒤 `PRIVACY_NOTICE_READY=true`로 설정합니다.
6. 배포 후 `/admin.html`에서 관리자 로그인과 신청 목록을 확인합니다.

접수 설정 전에는 신청 버튼이 비활성화됩니다. 개인상담 버튼은 제공된 카카오 오픈채팅으로 연결됩니다.

