# Manitto 🎁

친구들과 온라인으로 마니또를 진행할 수 있는 웹 서비스입니다.

## 배포 주소

https://manitto-v2.vercel.app

## 프로젝트 소개

친구들과 직접 만나지 않아도 마니또를 진행할 수 있도록 기획한
React 기반 SPA 웹 서비스입니다.

방 생성부터 친구 초대, 랜덤 추첨, 개인별 결과 확인 및
전체 결과 공개까지 하나의 서비스에서 진행할 수 있도록 구현했습니다.

## 기술 스택

- React
- Vite
- React Router
- JavaScript
- CSS
- Supabase (PostgreSQL, Auth)
- Vercel

## 주요 기능

- 마니또 방 등록, 조회, 수정, 삭제
- 게스트 인증 및 보호 라우트
- 초대 코드 및 링크 공유
- 참여자 관리
- 방 이름 검색 및 역할별 필터링
- 무작위 순환 배정 알고리즘
- 개인별 비밀 결과 조회
- 공개일에 따른 전체 결과 공개
- 폼 유효성 검증
- 로딩, 에러, 빈 상태 처리
- 반응형 UI

## 프로젝트 구조

```text
src/
├── components/  # 재사용 UI 컴포넌트
├── pages/       # 라우트별 페이지
├── hooks/       # 커스텀 훅
├── context/     # 전역 인증 상태
├── lib/         # Supabase 연결
├── App.jsx
└── index.css
```

## 로컬 실행 방법

```bash
git clone https://github.com/minhee04/manitto-v2.git
cd manitto-v2
npm install
npm run dev
```

프로젝트 최상위 경로에 `.env.local` 파일을 생성하고
설정된 Supabase 프로젝트의 연결 정보를 입력해야 합니다.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Supabase에는 rooms, members, assignments 테이블과
관련 RLS 정책 및 RPC 함수가 구성되어 있어야 합니다.

## React 설계

- 공통 UI를 컴포넌트로 분리하여 재사용성을 높였습니다.
- Controlled Input을 활용하여 폼 상태를 관리했습니다.
- useEffect와 커스텀 훅을 이용하여 원격 데이터를 조회합니다.
- Context로 사용자 인증 상태를 전역 관리합니다.
- useMemo를 적용하여 검색 및 필터링 결과를 관리합니다.
- 인증 상태와 사용자 권한에 따라 화면을 조건부 렌더링합니다.

## 참고 사항

게스트 인증 방식으로 동작하기 때문에 브라우저 데이터를
삭제하거나 다른 기기로 접속하면 기존 계정에 접근할 수 없습니다.

## 개발자

minhee04