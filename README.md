# Manitto 🎁

친구들과 직접 만나지 않아도 마니또를 진행할 수 있는
React 기반 SPA 웹 서비스입니다.

## 프로젝트 소개

마니또 방 생성부터 친구 초대, 랜덤 추첨, 개인별 결과 확인 및
전체 결과 공개까지 온라인으로 진행할 수 있도록 기획하고 구현했습니다.

**배포 주소:** https://manitto-v2.vercel.app

## 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React, JavaScript, CSS |
| Routing | React Router |
| Backend | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Build Tool | Vite |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## 주요 기능

- 마니또 방 생성, 조회, 수정, 삭제
- 게스트 인증 및 보호 라우트
- 초대 코드 및 링크 공유
- 참여자 목록 및 방장 권한 관리
- 방 이름 검색 및 역할별 필터링
- 무작위 순환 배정 알고리즘
- 개인별 비밀 결과 조회
- 공개일에 따른 전체 결과 공개
- 폼 유효성 검증 및 비동기 상태 처리
- 반응형 UI

## 프로젝트 구조

```text
src/
├── components/  # 재사용 UI 및 기능 컴포넌트
├── pages/       # 라우트별 화면 및 이벤트 처리
├── hooks/       # 데이터 조회 및 인증 관련 커스텀 훅
├── context/     # 전역 인증 상태 관리
├── lib/         # Supabase 연결 설정
├── App.jsx      # 라우팅 및 공통 레이아웃 구성
└── index.css    # 공통 스타일 및 반응형 디자인
```

페이지, UI, 데이터 처리 로직을 역할에 따라 분리하여
코드의 재사용성과 유지보수성을 높였습니다.

## 페이지 및 라우팅

| 경로 | 페이지 | 역할 |
|---|---|---|
| `/` | Home | 메인 및 게스트 인증 |
| `/rooms` | RoomList | 방 목록 조회 및 필터링 |
| `/rooms/new` | RoomCreate | 방 생성 |
| `/rooms/join` | RoomJoin | 초대 코드를 통한 참여 |
| `/rooms/:id` | RoomDetail | 방 상세 및 참여자 관리 |
| `/rooms/:id/edit` | RoomEdit | 방 정보 수정 |
| `/rooms/:id/result` | RoomResult | 개인별 추첨 결과 확인 |
| `*` | NotFound | 잘못된 주소 처리 |

## 컴포넌트 설계

페이지 컴포넌트는 데이터 흐름과 사용자 이벤트를 담당하고,
재사용 컴포넌트는 화면 표시와 공통 기능을 담당하도록 분리했습니다.

| 컴포넌트 | 역할 |
|---|---|
| Header | 공통 네비게이션 |
| Layout | 공통 페이지 레이아웃 |
| Button | 버튼 및 비활성화 상태 |
| Input | 입력값 및 검증 오류 표시 |
| Card | 공통 카드 UI |
| Loading | 로딩 상태 표시 |
| ErrorState | 오류 메시지 및 재시도 |
| EmptyState | 빈 데이터 안내 |
| RoomForm | 방 생성·수정 폼 |
| RoomCard | 방 목록 카드 |
| StatusBadge | 마니또 진행 상태 표시 |
| RoomMembers | 참여자 목록 및 추첨 |
| RoomReveal | 마니또 결과 공개 |
| InviteShare | 초대 코드 및 링크 공유 |

총 14개의 props 기반 재사용 컴포넌트를 구성했습니다.

특히 RoomForm은 등록과 수정 화면에서 동일한 입력 구조를
사용하므로 하나의 컴포넌트로 구현했습니다.

RoomCreate는 등록 함수를 전달하고, RoomEdit은 기존 데이터와
수정 함수를 전달하여 같은 폼을 서로 다른 목적으로 사용합니다.

## React 상태 관리

### Props와 State

props는 부모 컴포넌트에서 자식 컴포넌트로 전달하는 데이터이며,
state는 컴포넌트가 관리하는 동적인 상태입니다.

RoomForm은 initialValues와 onSubmit을 props로 전달받고,
입력값(form), 검증 오류(errors), 제출 여부(submitting)는
내부 state로 관리합니다.

사용자의 입력 이벤트가 발생하면 setForm을 통해 상태를 변경하고,
변경된 상태를 기반으로 입력 화면을 다시 렌더링합니다.

### 전역 상태 관리

AuthProvider와 Context를 이용하여 사용자 인증 상태를 관리합니다.
각 페이지와 컴포넌트는 useAuth를 통해 인증 정보에 접근합니다.

인증 여부에 따라 네비게이션과 보호 라우트를 다르게 렌더링하며,
방장 여부에 따라 수정, 삭제, 추첨 등의 기능을 구분합니다.

## 커스텀 훅 설계

데이터 요청 로직과 화면 표시 로직의 책임을 분리하기 위해
커스텀 훅을 사용했습니다.

| 훅 | 역할 |
|---|---|
| useRooms | 방 목록 조회 및 로딩·오류·재조회 관리 |
| useRoomDetail | 특정 방의 상세 정보 조회 및 상태 관리 |
| useAuth | Context에 저장된 인증 정보 접근 |

### 데이터 조회 흐름

```text
페이지 접근
    ↓
커스텀 훅 호출
    ↓
useEffect 실행
    ↓
Supabase 데이터 요청
    ↓
React state 갱신
    ↓
화면 리렌더링
```

useRooms는 최초 마운트 및 requestId 변경 시 실행됩니다.
useRoomDetail은 id와 requestId를 의존성 배열로 사용하므로
방 ID가 변경되거나 재조회가 요청되면 데이터를 다시 가져옵니다.

또한 Effect 정리 함수를 사용하여 이전 요청의 결과가
불필요하게 반영되지 않도록 처리했습니다.

## 비동기 데이터 상태 처리

| 상태 | 렌더링 방식 |
|---|---|
| Loading | Loading 컴포넌트 표시 |
| Success | 조회한 데이터 렌더링 |
| Error | ErrorState 및 재시도 버튼 표시 |
| Empty | EmptyState 컴포넌트 표시 |

공통 상태 UI를 재사용하여 각 페이지에서 일관된 방식으로
비동기 요청 결과를 처리했습니다.

## 상태 변경과 렌더링

| 기능 | 상태 변경 | 화면 변화 |
|---|---|---|
| 방 검색 | search 변경 | 검색 결과 목록 갱신 |
| 역할별 필터링 | filter 변경 | 조건에 맞는 방만 표시 |
| 폼 입력 | form 변경 | 입력값 갱신 |
| 유효성 검증 | errors 변경 | 오류 메시지 표시 |
| 폼 제출 | submitting 변경 | 저장 버튼 비활성화 |
| 마니또 추첨 | drawing 및 status 변경 | 추첨 진행과 결과 링크 표시 |
| 사용자 인증 | user 변경 | 네비게이션 및 접근 가능 화면 변경 |

방 목록에서는 useMemo를 사용하여 방 데이터, 검색어,
필터 또는 사용자 ID가 변경될 때 필터링 결과를 다시 계산하도록
구현했습니다.

## 주요 기능의 데이터 흐름

### 방 생성

```text
/rooms/new 접근
    ↓
RoomCreate 렌더링
    ↓
RoomForm 입력 및 유효성 검증
    ↓
Supabase INSERT 요청
    ↓
저장 성공
    ↓
/rooms/:id 이동
    ↓
상세 데이터 조회 및 렌더링
```

### 방 상세 조회

```text
/rooms/:id 접근
    ↓
useParams로 방 ID 가져오기
    ↓
useRoomDetail(id) 호출
    ↓
Supabase 데이터 조회
    ↓
상태 갱신 및 상세 화면 렌더링
```

### 마니또 진행 상태

```text
waiting (참여 대기)
    ↓ 방장 추첨
active (마니또 진행 중)
    ↓ 방장 공개
revealed (전체 결과 공개)
```

## Supabase 선택 이유

기존에 학습한 SQL과 관계형 데이터베이스 지식을 활용할 수 있고,
방, 참여자, 추첨 결과의 관계를 외래키 및 제약조건으로
설계하기 적합하다고 판단했습니다.

또한 별도의 백엔드 서버를 구축하지 않고도 데이터베이스,
사용자 인증 및 데이터 접근 정책을 사용할 수 있어
React의 상태 관리와 데이터 흐름 학습에 집중할 수 있었습니다.

### 데이터베이스 구성

| 테이블 | 역할 |
|---|---|
| rooms | 마니또 방 정보 |
| members | 방별 참여자 정보 |
| assignments | 마니또 배정 결과 |

## 개발 과정 및 문제 해결

### 사용자별 접근 권한

추첨 결과의 비밀 유지를 위해 화면에서 버튼을 숨기는 것뿐 아니라
Supabase의 RLS 정책과 RPC 함수를 적용했습니다.

참여 전에는 다른 사용자의 방 정보를 조회할 수 없도록 제한하고,
초대 코드 검증을 통해 방에 참여하도록 구현했습니다.

또한 방장과 참여자의 접근 권한을 구분하고, 전체 공개 전에는
각 참여자가 자신의 배정 결과만 확인할 수 있도록 처리했습니다.

### 동적 라우팅 충돌

초대 코드 입력 페이지의 라우트가 누락되면서
`/rooms/join`의 join이 방 ID로 인식되는 문제가 발생했습니다.

별도의 RoomJoin 라우트를 추가하여 해결했습니다.

### SPA 배포 라우팅

배포 환경에서 상세 페이지나 초대 링크로 직접 접근해도
React Router가 정상적으로 동작하도록 vercel.json에
rewrite 설정을 적용했습니다.

### 환경변수 관리

Supabase 연결 정보를 .env.local 파일로 분리하고,
.gitignore를 통해 Git 추적 대상에서 제외했습니다.

Vercel 배포 환경에는 별도로 환경변수를 등록했습니다.

## 로컬 실행 방법

### 1. 프로젝트 설치

```bash
git clone https://github.com/minhee04/manitto-v2.git
cd manitto-v2
npm install
```

### 2. 환경변수 설정

프로젝트 최상위 경로에 `.env.local` 파일을 생성합니다.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Supabase 프로젝트에 rooms, members, assignments 테이블과
관련 RLS 정책 및 RPC 함수가 구성되어 있어야 합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

### 4. 코드 검사 및 빌드

```bash
npm run lint
npm run build
```

## 참고 사항

게스트 인증 방식으로 동작하기 때문에 브라우저 데이터를 삭제하거나
다른 기기로 접속하면 기존 게스트 계정에 접근할 수 없습니다.

## 배포 환경 CRUD 검증

Vercel 배포 환경에서 테스트용 방을 생성하고,
조회, 수정, 삭제 기능이 정상적으로 동작하는지 검증했습니다.

### Create - 방 생성

![방 생성](docs/screenshots/create.webp)

### Read - 방 목록 및 상세 조회

![방 목록 조회](docs/screenshots/read.webp)

### Update - 방 정보 수정

![방 수정 폼](docs/screenshots/edit.webp)

![방 수정 결과](docs/screenshots/update.webp)

### Delete - 방 삭제

![방 삭제 결과](docs/screenshots/delete.webp)

## 개발자

minhee04