# 미라클 마케팅 AI 사원 맴버십 모집

정적 모집 페이지와 Vercel 함수, Supabase 신청 저장 및 관리자 페이지입니다.

1. Supabase SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. Supabase Authentication에서 관리자 계정을 만들고, 해당 사용자의 UUID를 `admin_users`에 등록합니다.
3. Vercel 프로젝트의 Root Directory를 이 폴더로 지정합니다.
4. Vercel 환경 변수에 `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`를 등록합니다. secret 키는 서버 함수에만 사용하고 브라우저에 노출하지 않습니다.
5. 운영자 김도희, 보유 기간 3년이 표시된 개인정보 안내를 확인한 뒤 `PRIVACY_NOTICE_READY=true`로 설정합니다.
6. 배포 후 `/admin.html`에서 관리자 로그인과 신청 목록을 확인합니다.

접수 설정 전에는 신청 버튼이 비활성화됩니다. 개인상담 버튼은 제공된 카카오 오픈채팅으로 연결됩니다.

## 관리자 앱 설치

배포된 `/admin.html`을 휴대폰에서 열고 Android의 ‘앱 설치’ 또는 iPhone Safari의 ‘공유 → 홈 화면에 추가’를 선택합니다. 설치 버튼이 지원되는 브라우저에는 페이지 상단에 표시됩니다. 인터넷이 끊겨도 로그인 화면은 열리지만, 로그인과 신청 목록 조회에는 연결이 필요합니다. 신청자 정보, 비밀번호, 인증 토큰은 서비스 워커 캐시에 저장하지 않습니다.