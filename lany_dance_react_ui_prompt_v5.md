# Lany Dance(라니댄스) React + JavaScript UI 구현 프롬프트 v5

> 목적: 이 문서는 Claude Code / Codex에게 전달하여 **React + JavaScript 기반의 PC·모바일 반응형 웹 UI 목업**을 구현하기 위한 작업 지시서입니다.  
> 기존 v4에서 확장된 내용: **사용자/관리자 폴더 분리 구조는 유지**하면서, 사용자 로그인은 **네이버·카카오 소셜 로그인**, 강좌 장소는 **네이버지도·카카오지도 연동 가능 구조**로 구체화합니다.

---

## 1. 프로젝트 개요

서비스명은 **Lany Dance(라니댄스)**이며, 오프라인 K-POP 댄스 스튜디오의 웹 서비스입니다.

주요 사용자는 K-POP과 댄스를 좋아하는 20~30대 여성입니다.  
사용자는 포인트를 충전한 뒤, 보유 포인트로 원하는 수업을 신청합니다.  
관리자는 로그인 후 관리자 화면에서 회원 포인트를 충전/차감하고, 강좌를 추가·수정·삭제하며, 강좌별 신청 인원을 확인할 수 있습니다.

이번 작업은 실제 백엔드 연동 전 단계의 **프론트엔드 목업 UI**입니다.

따라서 다음 조건을 지켜 주세요.

```txt
- 실제 API 연동은 하지 않습니다.
- 모든 데이터는 mock data 파일로 관리합니다.
- 로그인, 포인트 충전, 수강신청, 강좌 추가/수정/삭제는 실제 서버 저장 없이 프론트 상태 기반으로 동작하는 목업으로 구현합니다.
- UI/UX 흐름을 확인할 수 있을 정도의 인터랙션은 구현합니다.
- PC와 모바일 모두 자연스럽게 보이도록 반응형으로 구현합니다.
```

---

## 2. 기술 스택

```txt
Framework: React
Language: JavaScript
Routing: react-router-dom
Styling: 일반 CSS, CSS Modules, SCSS 중 프로젝트 상황에 맞게 선택
State: useState, useMemo, useContext 수준의 로컬 상태
API: 없음. mock data 사용
Responsive: Mobile-first + PC responsive
```

외부 UI 라이브러리는 필수로 사용하지 않아도 됩니다.  
디자인 완성도를 위해 아이콘이 필요하다면 `lucide-react` 또는 `react-icons`를 사용할 수 있습니다.

---

## 3. 권장 폴더 구조: 사용자 영역과 관리자 영역 분리 필수

이번 프로젝트는 **사용자 화면(User App)**과 **관리자 화면(Admin App)**을 명확히 분리해서 개발해 주세요.

핵심 원칙은 다음과 같습니다.

```txt
- 사용자 화면과 관리자 화면은 pages, components, styles, routes 기준으로 분리합니다.
- 공통으로 쓰는 버튼, 모달, 배지, 레이아웃 유틸만 shared/common 영역에 둡니다.
- 사용자 화면 전용 컴포넌트가 관리자 폴더에 들어가면 안 됩니다.
- 관리자 화면 전용 컴포넌트가 사용자 폴더에 들어가면 안 됩니다.
- mock data는 공통 데이터이므로 data 폴더에서 함께 관리합니다.
- 로그인/Auth 상태와 포인트/강좌 상태는 context 또는 store 폴더에서 공통 관리합니다.
```

### 3-1. 최종 권장 폴더 구조

아래 구조를 기준으로 구현해 주세요.

```txt
src/
  assets/
    images/
      covers/
      profiles/
      studio/
      icons/

  app/
    App.jsx
    router.jsx

  routes/
    userRoutes.jsx
    adminRoutes.jsx
    ProtectedRoute.jsx
    AdminRoute.jsx

  layouts/
    user/
      UserLayout.jsx
      UserHeader.jsx
      UserBottomNavigation.jsx
    admin/
      AdminLayout.jsx
      AdminHeader.jsx
      AdminSidebar.jsx

  pages/
    user/
      MainPage.jsx
      ClassRegistrationPage.jsx
      MyPage.jsx
      LoginPage.jsx
    admin/
      AdminDashboardPage.jsx
      AdminMembersPage.jsx
      AdminClassesPage.jsx

  components/
    common/
      Button.jsx
      Badge.jsx
      Modal.jsx
      EmptyState.jsx
      SectionTitle.jsx
      ConfirmDialog.jsx
      FormInput.jsx
      SelectBox.jsx
      Toast.jsx
    user/
      HeroSection.jsx
      LineupCard.jsx
      StudioInfo.jsx
      FilterTabs.jsx
      ClassCard.jsx
      ClassTypeTabs.jsx
      ScheduleItem.jsx
      PointBalanceCard.jsx
      PointHistoryList.jsx
      RegisteredClassList.jsx
      CompletedClassList.jsx
      QuickMenu.jsx
    admin/
      AdminStatCard.jsx
      MemberTable.jsx
      MemberDetailPanel.jsx
      PointAdjustModal.jsx
      PointHistoryPanel.jsx
      ClassManageTable.jsx
      ClassFormModal.jsx
      ClassApplicantsModal.jsx
      ApplicantList.jsx

  data/
    mockUsers.js
    mockClasses.js
    mockPointHistories.js
    mockRegistrations.js
    mockAdmin.js
    mockNotices.js
    mockStudio.js

  context/
    AuthContext.jsx
    AppDataContext.jsx

  hooks/
    useAuth.js
    useClasses.js
    usePoints.js
    useResponsive.js

  utils/
    formatDate.js
    formatPoint.js
    classStatus.js
    constants.js

  styles/
    global.css
    variables.css
    responsive.css
    common.css
    user.css
    admin.css

  main.jsx
```

### 3-2. 사용자 폴더 역할

사용자 화면 관련 파일은 반드시 아래 영역에 둡니다.

```txt
pages/user/
components/user/
layouts/user/
styles/user.css
routes/userRoutes.jsx
```

사용자 화면에 포함되는 기능은 다음과 같습니다.

```txt
- 메인 페이지
- 수강신청 페이지
- 마이페이지
- 로그인 페이지
- 내가 신청한 수업 확인
- 수강했던 수업 확인
- 포인트 잔액 확인
- 포인트 사용 이력 확인
- 인스타그램 링크 이동
- 1:1 개인반 직접문의 이동
```

사용자 화면은 감성적이고 브랜드 중심적인 UI를 유지합니다.

```txt
- 모바일에서는 앱처럼 보이는 카드형 UI
- PC에서는 중앙 정렬된 콘텐츠와 카드 그리드 사용
- 브랜드 컬러 #B9375D 적극 사용
- 여성 타깃 K-POP 스튜디오 느낌 유지
```

### 3-3. 관리자 폴더 역할

관리자 화면 관련 파일은 반드시 아래 영역에 둡니다.

```txt
pages/admin/
components/admin/
layouts/admin/
styles/admin.css
routes/adminRoutes.jsx
```

관리자 화면에 포함되는 기능은 다음과 같습니다.

```txt
- 관리자 대시보드
- 회원관리
- 회원별 포인트 증감 처리
- 회원별 포인트 이력 확인
- 최근 가입 회원 확인
- 강의관리
- 강좌 추가
- 강좌 수정
- 강좌 삭제
- 강좌별 수강 신청자 목록 확인
- 강좌별 정원 / 신청 인원 / 남은 자리 확인
```

관리자 화면은 사용자 화면과 구분되는 대시보드형 UI로 구현합니다.

```txt
- PC에서는 좌측 사이드바 + 우측 콘텐츠 영역 구조
- 모바일에서는 상단 관리자 헤더 + 카드/테이블 축약형 구조
- 관리자 화면도 브랜드 컬러 #B9375D는 유지
- 다만 사용자 화면보다 더 실용적이고 데이터 중심적으로 구성
```

### 3-4. 공통 폴더 역할

공통 컴포넌트는 사용자와 관리자 양쪽에서 모두 사용하는 경우에만 `components/common`에 둡니다.

```txt
components/common/
  Button.jsx
  Badge.jsx
  Modal.jsx
  EmptyState.jsx
  SectionTitle.jsx
  ConfirmDialog.jsx
  FormInput.jsx
  SelectBox.jsx
  Toast.jsx
```

공통 컴포넌트 작성 기준은 다음과 같습니다.

```txt
- 특정 페이지의 문구나 비즈니스 로직을 넣지 않습니다.
- props로 label, variant, size, onClick 등을 받아 재사용 가능하게 만듭니다.
- 사용자/관리자 스타일 차이가 필요한 경우 className 또는 variant로 제어합니다.
```

예시:

```jsx
<Button variant="primary">수강 신청</Button>
<Button variant="outline">취소하기</Button>
<Button variant="danger">삭제</Button>
```

### 3-5. 라우트 파일 분리 기준

라우팅도 사용자와 관리자를 분리해 주세요.

```txt
routes/userRoutes.jsx
routes/adminRoutes.jsx
routes/ProtectedRoute.jsx
routes/AdminRoute.jsx
```

예시 구조:

```jsx
// routes/userRoutes.jsx
import MainPage from '../pages/user/MainPage';
import ClassRegistrationPage from '../pages/user/ClassRegistrationPage';
import MyPage from '../pages/user/MyPage';
import LoginPage from '../pages/user/LoginPage';
import UserLayout from '../layouts/user/UserLayout';
import ProtectedRoute from './ProtectedRoute';

export const userRoutes = [
  {
    path: '/',
    element: <UserLayout />,
    children: [
      { index: true, element: <MainPage /> },
      { path: 'register', element: <ClassRegistrationPage /> },
      { path: 'login', element: <LoginPage /> },
      {
        path: 'mypage',
        element: (
          <ProtectedRoute>
            <MyPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
];
```

```jsx
// routes/adminRoutes.jsx
import AdminLayout from '../layouts/admin/AdminLayout';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminMembersPage from '../pages/admin/AdminMembersPage';
import AdminClassesPage from '../pages/admin/AdminClassesPage';
import AdminRoute from './AdminRoute';

export const adminRoutes = [
  {
    path: '/admin',
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: 'members', element: <AdminMembersPage /> },
      { path: 'classes', element: <AdminClassesPage /> },
    ],
  },
];
```

`router.jsx`에서는 userRoutes와 adminRoutes를 합쳐서 사용합니다.

```jsx
// app/router.jsx
import { createBrowserRouter } from 'react-router-dom';
import { userRoutes } from '../routes/userRoutes';
import { adminRoutes } from '../routes/adminRoutes';

export const router = createBrowserRouter([
  ...userRoutes,
  ...adminRoutes,
]);
```

### 3-6. Layout 분리 기준

사용자 화면과 관리자 화면의 레이아웃은 반드시 분리합니다.

```txt
layouts/user/UserLayout.jsx
layouts/admin/AdminLayout.jsx
```

사용자 레이아웃 예시:

```jsx
// layouts/user/UserLayout.jsx
import { Outlet } from 'react-router-dom';
import UserHeader from './UserHeader';
import UserBottomNavigation from './UserBottomNavigation';

export default function UserLayout() {
  return (
    <div className="user-app-shell">
      <UserHeader />
      <main className="user-main">
        <Outlet />
      </main>
      <UserBottomNavigation />
    </div>
  );
}
```

관리자 레이아웃 예시:

```jsx
// layouts/admin/AdminLayout.jsx
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

export default function AdminLayout() {
  return (
    <div className="admin-app-shell">
      <AdminSidebar />
      <div className="admin-content-shell">
        <AdminHeader />
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

### 3-7. CSS 파일 분리 기준

CSS도 사용자와 관리자를 분리합니다.

```txt
styles/global.css       → reset, body, font, 기본 변수 import
styles/variables.css    → 색상, radius, shadow, breakpoint 변수
styles/responsive.css   → 공통 반응형 유틸
styles/common.css       → 공통 컴포넌트 스타일
styles/user.css         → 사용자 화면 전용 스타일
styles/admin.css        → 관리자 화면 전용 스타일
```

사용자 스타일 클래스는 `user-` 접두사를 권장합니다.

```css
.user-app-shell {}
.user-main {}
.user-hero {}
.user-class-card {}
.user-point-card {}
```

관리자 스타일 클래스는 `admin-` 접두사를 권장합니다.

```css
.admin-app-shell {}
.admin-sidebar {}
.admin-main {}
.admin-table {}
.admin-stat-card {}
```

이렇게 하면 사용자 화면과 관리자 화면 스타일 충돌을 줄일 수 있습니다.

### 3-8. 데이터와 상태 관리는 공통으로 두기

사용자 화면과 관리자 화면은 같은 데이터를 바라봐야 합니다.

예를 들어 관리자가 회원에게 100,000P를 충전하면, 사용자의 마이페이지에서도 해당 잔액이 반영되어야 합니다.

따라서 mock data와 상태는 아래처럼 공통 관리합니다.

```txt
data/mockUsers.js
data/mockClasses.js
data/mockPointHistories.js
data/mockRegistrations.js
context/AppDataContext.jsx
```

`AppDataContext`에서 관리할 상태 예시는 다음과 같습니다.

```txt
- users
- classes
- registrations
- pointHistories
- addPoint(userId, amount, reason)
- subtractPoint(userId, amount, reason)
- registerClass(userId, classId)
- cancelClass(userId, classId)
- createClass(classData)
- updateClass(classId, classData)
- deleteClass(classId)
```

### 3-9. 개발 시 폴더 분리 체크리스트

구현이 끝난 뒤 아래 기준을 확인해 주세요.

```txt
[ ] pages/user 안에는 사용자 페이지 파일만 있다.
[ ] pages/admin 안에는 관리자 페이지 파일만 있다.
[ ] components/user 안에는 사용자 전용 컴포넌트만 있다.
[ ] components/admin 안에는 관리자 전용 컴포넌트만 있다.
[ ] components/common 안에는 양쪽에서 실제로 공유하는 컴포넌트만 있다.
[ ] layouts/user와 layouts/admin이 분리되어 있다.
[ ] userRoutes.jsx와 adminRoutes.jsx가 분리되어 있다.
[ ] 사용자 CSS와 관리자 CSS가 분리되어 있다.
[ ] 관리자 포인트 조정 결과가 사용자 마이페이지에 반영된다.
[ ] 관리자 강좌 수정 결과가 사용자 수강신청 페이지에 반영된다.
```

---

## 4. 전체 디자인 방향

### 핵심 콘셉트

- 트렌디한 20~30대 여성을 타깃으로 한 K-POP 댄스 스튜디오 웹
- 강사는 **라니쌤 1명**으로 고정
- 수업 종류는 다음 4가지로 구성

```txt
평일반
주말반
단체반
1:1 개인반
```

- `1:1 개인반`은 즉시 포인트 결제/수강신청이 아니라 **직접문의** 방식으로 처리
- 강의 장소와 시간은 강좌마다 달라질 수 있음
- 메인, 수강신청, 마이페이지는 사용자용 화면
- 관리자 로그인 시 관리자 전용 화면 접근 가능
- 힙하고 에너지 있지만, 과하게 복잡하지 않은 고급스러운 분위기
- 여백이 넓고, 카드형 UI 중심
- 모바일에서는 앱처럼 보이고, PC에서는 중앙 정렬된 웹앱 또는 대시보드 형태로 보이게 구현

---

## 5. 브랜드 디자인 시스템

### 컬러

```css
:root {
  --color-primary: #B9375D;
  --color-primary-dark: #9F2F50;
  --color-primary-light: #FBEAF0;

  --color-text-main: #222222;
  --color-text-sub: #666666;
  --color-text-muted: #999999;

  --color-bg: #FFFFFF;
  --color-bg-soft: #F9F9F9;
  --color-border: #EAEAEA;

  --color-success: #2EAD5B;
  --color-warning: #F59E0B;
  --color-danger: #E5484D;
  --color-info: #3B82F6;

  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;

  --shadow-card: 0 8px 24px rgba(0, 0, 0, 0.08);
  --shadow-soft: 0 4px 14px rgba(0, 0, 0, 0.06);
}
```

### 타이포그래피

```css
body {
  margin: 0;
  font-family: Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: var(--color-bg-soft);
  color: var(--color-text-main);
}
```

### 공통 UI 규칙

```txt
Primary Button: #B9375D 배경 + 흰색 텍스트
Secondary Button: 흰색 배경 + #B9375D border/text
Danger Button: 흰색 또는 연한 빨강 배경 + red text
Active Tab: #B9375D 배경 + 흰색 텍스트
Inactive Tab: 흰색 또는 연회색 배경 + 옅은 border
Card: 흰색 배경 + border-radius 16px~24px + 부드러운 shadow
Text: 본문 #222222, 보조 #666666, 약한 정보 #999999
```

---

## 6. 반응형 요구사항

이번 프로젝트는 **모바일 우선 + PC 대응**으로 구현합니다.

### 모바일 기준

```txt
- 기준 너비: 360px~480px
- 전체 화면은 앱처럼 보이게 구성
- 카드는 세로 스택
- 수강신청 카드도 세로 리스트
- 하단 네비게이션 사용 가능
- 터치 버튼 높이는 최소 44px 이상
```

### 태블릿/PC 기준

```txt
- 768px 이상부터 레이아웃 확장
- 사용자 화면은 max-width 1120px 컨테이너 사용
- 메인 페이지의 라인업 카드는 3~4열 그리드 또는 가로 스크롤 유지 가능
- 수강신청 페이지는 카드 2열 그리드 가능
- 마이페이지는 좌우 2단 구성 가능
  - 좌측: 프로필/포인트
  - 우측: 신청 수업/포인트 이력
- 관리자 화면은 PC에서 사이드바 + 콘텐츠 대시보드 형태
- 모바일 관리자 화면은 상단 탭 또는 접이식 메뉴로 대응
```

### 예시 CSS

```css
.page-container {
  width: 100%;
  max-width: 480px;
  min-height: 100vh;
  margin: 0 auto;
  background: #fff;
}

@media (min-width: 768px) {
  .page-container {
    max-width: 1120px;
    padding: 0 32px;
    background: transparent;
  }

  .responsive-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }
}

@media (min-width: 1024px) {
  .responsive-grid.three-columns {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

---

## 7. 라우팅 구조

다음 라우트를 구현해 주세요.

```txt
/                  → MainPage
/register          → ClassRegistrationPage
/mypage            → MyPage
/login             → LoginPage
/admin             → AdminDashboardPage
/admin/members     → AdminMembersPage
/admin/classes     → AdminClassesPage
```

### 접근 권한 목업 규칙

```txt
- 일반 사용자 로그인 상태: /, /register, /mypage 접근 가능
- 관리자 로그인 상태: 사용자 페이지 + /admin 이하 접근 가능
- 비로그인 상태: 메인과 수강신청 페이지는 볼 수 있음
- 수강 신청 버튼 클릭 시 비로그인이라면 로그인 안내 모달 표시
- 관리자 페이지 접근 시 admin이 아니면 로그인 페이지 또는 권한 없음 화면 표시
```

실제 인증은 필요 없고, 목업 로그인으로 처리합니다.


### 7-1. 라우팅 구현 시 폴더 분리 반영

라우트 정의는 `App.jsx`에 모두 직접 작성하지 말고, 아래처럼 분리해 주세요.

```txt
routes/userRoutes.jsx   → 사용자 페이지 라우트
routes/adminRoutes.jsx  → 관리자 페이지 라우트
app/router.jsx          → 사용자 라우트와 관리자 라우트 결합
```

이 구조를 사용하면 사용자 서비스와 관리자 서비스를 나중에 별도 앱처럼 분리하거나, 관리자 기능만 별도 도메인으로 옮기기도 쉽습니다.

---

## 8. 로그인 목업 정책

### LoginPage

로그인 페이지는 사용자/관리자 전환 테스트가 가능해야 합니다.

예시 UI:

```txt
- 로고: Lany Dance
- 안내 문구: 라니댄스에 오신 것을 환영합니다.
- 사용자 로그인 버튼: 김라니 회원으로 로그인
- 관리자 로그인 버튼: 관리자 라니쌤으로 로그인
```

버튼 클릭 시 `AuthContext`에 아래와 같이 상태를 저장합니다.

```js
const mockLoginUser = {
  id: 'user-001',
  role: 'user',
  name: '김라니',
  phone: '010-1234-5678',
};

const mockLoginAdmin = {
  id: 'admin-001',
  role: 'admin',
  name: '라니쌤',
  phone: '010-0000-0000',
};
```

---

# USER PAGE 1. Main Page — 메인 페이지

## 목표

라니댄스 브랜드의 첫인상을 보여주는 랜딩 페이지입니다. 방문자가 K-POP 댄스 수업의 분위기를 직관적으로 느끼고, 바로 수강신청 페이지로 이동할 수 있어야 합니다.

## 구성 요소

### Header

```txt
- 왼쪽: Lany Dance 로고
- 오른쪽: 로그인/마이페이지/햄버거 메뉴
- 관리자 로그인 상태라면 관리자 화면으로 이동하는 작은 버튼 또는 메뉴 노출
```

### Hero Section

```txt
Headline: 나를 바꾸는 1시간, 라니댄스
Sub text: K-POP으로 완성하는 나만의 자신감
CTA: 지금 수강신청하기
```

CTA 클릭 시 `/register`로 이동합니다.

### 이번 주 HOT K-POP 라인업

가로 스크롤 또는 PC에서는 그리드 카드로 보여주세요.

카드 정보:

```txt
- 곡명
- 아티스트
- 수업 종류
- 라니쌤 프로필
- 장소
- 시간
```

### Studio Info

```txt
- 인스타그램 링크
- 유튜브 링크는 선택
- 대표 문의 연락처 또는 카카오톡 문의 버튼
- 안내 문구: 장소는 수업별로 상이할 수 있습니다.
```

인스타그램 링크는 mock 값으로 넣습니다.

```js
instagramUrl: 'https://www.instagram.com/lanydance_official'
```

---

# USER PAGE 2. Class Registration Page — 수강신청 페이지

## 목표

사용자가 수업 목록을 확인하고, 보유 포인트를 사용하여 수강신청할 수 있는 페이지입니다.

## 필터 탭

기존 `초급`, `중급` 필터는 제거하고 아래 기준으로 구성합니다.

```txt
전체
평일반
주말반
단체반
1:1 개인반
```

## 강좌 카드 정보

각 강좌 카드는 아래 정보를 포함해야 합니다.

```txt
- 곡명 / 아티스트
- 강사: 라니쌤
- 수업 종류: 평일반 / 주말반 / 단체반 / 1:1 개인반
- 수업 날짜
- 수업 시간
- 장소
- 수강료 포인트
- 정원
- 신청 인원
- 잔여 인원
- 신청 상태: 신청가능 / 마감임박 / 마감
- 액션 버튼
```

### 액션 버튼 규칙

```txt
일반 강좌:
- 신청가능 또는 마감임박 → 수강 신청
- 마감 → 마감

1:1 개인반:
- 직접문의 버튼 표시
- 클릭 시 인스타그램 DM 또는 문의 안내 모달 표시
```

### 포인트 결제 목업 규칙

사용자가 `수강 신청` 버튼을 누르면 다음 규칙을 적용합니다.

```txt
1. 비로그인 상태면 로그인 안내 모달 표시
2. 로그인 상태지만 포인트 부족이면 포인트 부족 안내 모달 표시
3. 포인트가 충분하면 확인 모달 표시
4. 확인 시 사용자 포인트에서 강좌 수강료만큼 차감
5. registrations에 신청 내역 추가
6. pointHistories에 사용 이력 추가
7. class의 신청 인원 증가
```

실제 서버 저장은 하지 않고 프론트 상태만 변경합니다.

### 신청 확인 모달 문구 예시

```txt
AESPA - Whiplash 수업을 신청하시겠어요?
사용 포인트: 30,000P
수업 장소: 홍대 연습실 A룸
수업 시간: 2026.06.12 금 20:00 - 21:30

[취소] [신청하기]
```

---

# USER PAGE 3. My Page — 마이 페이지

## 목표

사용자가 본인의 신청 수업, 수강 완료 수업, 포인트 잔액과 사용 이력을 확인하는 페이지입니다.

## 구성 요소

### User Profile

```txt
안녕하세요, 김라니 회원님!
오늘도 즐겁게 춤춰볼까요?
```

### Point Balance Card

기존 회차권 형태 대신 **포인트 잔액 카드**로 변경합니다.

```txt
보유 포인트
72,000P

최근 충전: +100,000P
최근 사용: -28,000P
```

관리자가 10만원 입금 확인 후 100,000P를 충전해주는 구조입니다.

### 내가 신청한 수업

앞으로 들을 예정인 수업 목록입니다.

```txt
- 날짜
- 시간
- 곡명 / 아티스트
- 장소
- 사용 포인트
- QR 입장권 버튼 또는 상세 보기 버튼
- 취소하기 버튼
```

### 수강했던 수업

이미 수업 시간이 지난 수업 또는 상태가 completed인 수업을 보여줍니다.

```txt
- 날짜
- 곡명 / 아티스트
- 장소
- 사용 포인트
- 수강완료 배지
```

### 포인트 사용 이력

충전/차감 내역을 시간순으로 보여줍니다.

```txt
- 2026.06.01 +100,000P 관리자 충전
- 2026.06.03 -30,000P AESPA - Whiplash 수강신청
- 2026.06.04 +10,000P 이벤트 지급
```

필터가 있으면 좋습니다.

```txt
전체 / 충전 / 사용 / 환불 / 조정
```

### Quick Menu

```txt
공지사항
1:1 문의
인스타그램
이용 약관
로그아웃
```

---

# ADMIN PAGE 1. Admin Dashboard — 관리자 대시보드

## 목표

관리자가 현재 서비스 상태를 빠르게 확인할 수 있는 첫 화면입니다.

## 구성 요소

### 관리자 헤더

```txt
Lany Dance Admin
관리자: 라니쌤
사용자 화면으로 이동
로그아웃
```

### 요약 카드

```txt
- 전체 회원 수
- 최근 가입 회원 수
- 전체 개설 강좌 수
- 오늘 예정 수업 수
- 총 신청 건수
- 총 포인트 잔액 합계
```

### 최근 가입 회원

```txt
최근 가입순으로 5명 노출
이름 / 연락처 / 가입일 / 보유 포인트
```

### 최근 수강신청

```txt
회원명 / 강좌명 / 수업일 / 사용 포인트 / 신청일
```

---

# ADMIN PAGE 2. Members — 회원관리

## 목표

관리자가 회원 목록을 확인하고, 회원별 포인트를 증감시킬 수 있어야 합니다.

## 구성 요소

### 회원 목록 테이블

PC에서는 테이블, 모바일에서는 카드 리스트로 보여주세요.

필드:

```txt
- 회원명
- 연락처
- 가입일
- 보유 포인트
- 최근 신청 수업
- 상태: active / inactive
- 관리 버튼
```

### 검색/필터

```txt
- 이름 또는 전화번호 검색
- 최근 가입순
- 포인트 많은 순
- 포인트 적은 순
```

### 포인트 증감 기능

회원 row의 `포인트 조정` 버튼 클릭 시 모달을 띄웁니다.

모달 필드:

```txt
- 회원명
- 현재 포인트
- 조정 타입: 충전 / 차감 / 환불 / 이벤트 지급 / 관리자 조정
- 조정 포인트
- 사유 메모
- 확인 버튼
```

### 포인트 충전 정책

```txt
- 회원이 10만원 입금 → 관리자가 100,000P 충전
- 1원 = 1P 기준
- 관리자가 수동으로 포인트를 충전하는 방식
- 포인트 조정 시 반드시 pointHistories에 기록 남김
```

예시:

```txt
김라니 회원에게 100,000P를 충전하시겠어요?
사유: 10만원 입금 확인
```

---

# ADMIN PAGE 3. Classes — 강의관리

## 목표

관리자가 강좌를 추가, 수정, 삭제하고, 강좌별 수강신청 인원을 확인할 수 있어야 합니다.

## 구성 요소

### 강좌 목록

PC에서는 테이블, 모바일에서는 카드 리스트로 보여주세요.

필드:

```txt
- 강좌명
- 아티스트
- 수업 종류
- 수업 날짜
- 수업 시간
- 장소
- 수강료 포인트
- 정원
- 신청 인원
- 상태
- 관리 버튼
```

### 강좌 추가/수정 폼

`강좌 추가` 버튼 클릭 시 모달 또는 별도 폼을 표시합니다.

필드:

```txt
- 곡명
- 아티스트
- 수업 종류: 평일반 / 주말반 / 단체반 / 1:1 개인반
- 수업 날짜
- 시작 시간
- 종료 시간
- 장소명
- 상세 주소 또는 장소 안내
- 수강료 포인트
- 정원
- 상태: 모집중 / 마감임박 / 마감 / 숨김
- 썸네일 이미지 URL 또는 색상 테마
- 안내사항
```

### 장소/시간 가변 처리

강의 장소와 시간은 매번 달라질 수 있으므로, 강좌 데이터에 아래 필드를 반드시 포함합니다.

```js
locationName: '홍대 연습실 A룸',
locationAddress: '서울시 마포구 와우산로 00',
date: '2026-06-12',
startTime: '20:00',
endTime: '21:30',
```

### 신청 인원 확인

각 강좌 row의 `신청자 보기` 버튼 클릭 시 모달을 표시합니다.

모달 정보:

```txt
- 강좌명
- 수업 날짜/시간
- 장소
- 정원
- 신청 인원
- 신청자 목록
  - 회원명
  - 연락처
  - 신청일
  - 사용 포인트
  - 상태: 신청완료 / 취소 / 수강완료
```

### 삭제 규칙

목업에서는 실제 삭제 대신 상태를 `hidden`으로 변경하는 방식도 가능합니다.

```txt
- 신청자가 없는 강좌: 삭제 가능
- 신청자가 있는 강좌: 삭제 전 경고 모달 표시
- 실제 운영에서는 삭제보다는 숨김 처리 권장
```

---

## 9. Mock Data 설계

### mockUsers.js

```js
export const mockUsers = [
  {
    id: 'user-001',
    role: 'user',
    name: '김라니',
    phone: '010-1234-5678',
    joinedAt: '2026-06-01',
    pointBalance: 72000,
    status: 'active',
  },
  {
    id: 'user-002',
    role: 'user',
    name: '박민지',
    phone: '010-2345-6789',
    joinedAt: '2026-06-03',
    pointBalance: 100000,
    status: 'active',
  },
  {
    id: 'user-003',
    role: 'user',
    name: '이수아',
    phone: '010-3456-7890',
    joinedAt: '2026-06-05',
    pointBalance: 30000,
    status: 'active',
  },
];
```

### mockAdmin.js

```js
export const mockAdmin = {
  id: 'admin-001',
  role: 'admin',
  name: '라니쌤',
  phone: '010-0000-0000',
};
```

### mockClasses.js

```js
export const mockClasses = [
  {
    id: 'class-001',
    songTitle: 'Whiplash',
    artist: 'AESPA',
    instructor: '라니쌤',
    type: '평일반',
    date: '2026-06-12',
    startTime: '20:00',
    endTime: '21:30',
    locationName: '홍대 연습실 A룸',
    locationAddress: '서울시 마포구 와우산로 00',
    pricePoint: 30000,
    capacity: 8,
    registeredCount: 5,
    status: 'open',
    thumbnail: '/images/covers/whiplash.jpg',
    notice: '편한 운동복과 실내용 운동화를 준비해 주세요.',
  },
  {
    id: 'class-002',
    songTitle: 'How Sweet',
    artist: 'NewJeans',
    instructor: '라니쌤',
    type: '주말반',
    date: '2026-06-14',
    startTime: '14:00',
    endTime: '15:30',
    locationName: '연남 스튜디오 B홀',
    locationAddress: '서울시 마포구 연남동 00-00',
    pricePoint: 28000,
    capacity: 10,
    registeredCount: 9,
    status: 'almostFull',
    thumbnail: '/images/covers/how-sweet.jpg',
    notice: '초보자도 참여 가능한 수업입니다.',
  },
  {
    id: 'class-003',
    songTitle: 'REBEL HEART',
    artist: 'IVE',
    instructor: '라니쌤',
    type: '단체반',
    date: '2026-06-18',
    startTime: '19:00',
    endTime: '20:30',
    locationName: '합정 댄스룸 C',
    locationAddress: '서울시 마포구 합정동 00-00',
    pricePoint: 25000,
    capacity: 12,
    registeredCount: 4,
    status: 'open',
    thumbnail: '/images/covers/rebel-heart.jpg',
    notice: '단체 안무 위주로 진행됩니다.',
  },
  {
    id: 'class-004',
    songTitle: '1:1 Private Lesson',
    artist: 'Custom K-POP',
    instructor: '라니쌤',
    type: '1:1 개인반',
    date: null,
    startTime: null,
    endTime: null,
    locationName: '협의 후 결정',
    locationAddress: '인스타그램 DM 또는 직접 문의',
    pricePoint: null,
    capacity: 1,
    registeredCount: 0,
    status: 'inquiryOnly',
    thumbnail: '/images/covers/private.jpg',
    notice: '희망 곡, 난이도, 일정, 장소를 상담 후 확정합니다.',
  },
];
```

### mockRegistrations.js

```js
export const mockRegistrations = [
  {
    id: 'reg-001',
    userId: 'user-001',
    classId: 'class-001',
    registeredAt: '2026-06-06T10:20:00',
    usedPoint: 30000,
    status: 'registered',
  },
  {
    id: 'reg-002',
    userId: 'user-001',
    classId: 'class-002',
    registeredAt: '2026-06-06T11:00:00',
    usedPoint: 28000,
    status: 'completed',
  },
];
```

### mockPointHistories.js

```js
export const mockPointHistories = [
  {
    id: 'point-001',
    userId: 'user-001',
    type: 'charge',
    amount: 100000,
    balanceAfter: 100000,
    title: '관리자 충전',
    memo: '10만원 입금 확인',
    createdAt: '2026-06-01T09:00:00',
  },
  {
    id: 'point-002',
    userId: 'user-001',
    type: 'use',
    amount: -30000,
    balanceAfter: 70000,
    title: '수강신청',
    memo: 'AESPA - Whiplash',
    createdAt: '2026-06-06T10:20:00',
  },
  {
    id: 'point-003',
    userId: 'user-001',
    type: 'event',
    amount: 2000,
    balanceAfter: 72000,
    title: '이벤트 지급',
    memo: '신규 가입 웰컴 포인트',
    createdAt: '2026-06-06T12:00:00',
  },
];
```

---

## 10. 상태값 정의

### class.status

```txt
open        → 신청가능
almostFull  → 마감임박
closed      → 마감
hidden      → 숨김
inquiryOnly → 직접문의
```

### registration.status

```txt
registered → 신청완료
cancelled  → 취소
completed  → 수강완료
```

### pointHistory.type

```txt
charge  → 충전
use     → 사용
refund  → 환불
event   → 이벤트 지급
adjust  → 관리자 조정
```

---

## 11. 주요 인터랙션 요구사항

### 수강신청

```txt
- 수강 신청 버튼 클릭
- 로그인 여부 확인
- 포인트 잔액 확인
- 신청 확인 모달
- 신청 완료 시 포인트 차감 + 신청 내역 추가 + 포인트 이력 추가
- 이미 신청한 강좌라면 '이미 신청한 수업입니다' 안내
```

### 수강취소

마이페이지에서 `취소하기` 클릭 시:

```txt
- 취소 확인 모달
- 등록 상태를 cancelled로 변경
- 포인트 환불 이력 추가
- 사용자 포인트 복구
- 강좌 신청 인원 감소
```

목업에서는 취소 가능 기한 정책을 단순화해도 됩니다.

### 포인트 조정

관리자 회원관리에서:

```txt
- 포인트 조정 모달 열기
- 충전/차감/환불/이벤트/조정 타입 선택
- 금액 입력
- 사유 입력
- 확인 시 회원 포인트 변경
- pointHistories에 기록 추가
```

### 강좌 추가/수정/삭제

관리자 강의관리에서:

```txt
- 강좌 추가 버튼 → 폼 모달 열림
- 필수값 입력 후 저장 → 강좌 목록에 추가
- 수정 버튼 → 기존 값이 채워진 폼 모달 열림
- 삭제 또는 숨김 버튼 → 확인 모달 후 hidden 처리 또는 삭제
- 신청자 보기 → 강좌별 신청자 모달 표시
```

---

## 12. 추가로 들어가면 좋은 정보

아래 항목은 실제 서비스 운영을 고려할 때 추가하면 좋은 정보입니다. 이번 목업에서는 전부 구현하지 않아도 되지만, 데이터 구조와 UI 확장 가능성을 고려해 주세요.

### 사용자 정보

```txt
- 이름
- 연락처
- 인스타그램 아이디
- 가입일
- 최근 로그인일
- 보유 포인트
- 누적 사용 포인트
- 수강 횟수
- 관심 장르 또는 선호 아이돌/곡
```

### 강좌 정보

```txt
- 난이도: 입문 / 초급 / 중급 / 고급
- 수업 준비물
- 환불/취소 가능 시간
- 수업 진행 방식: 안무 전체 / 후렴 포인트 / 영상 촬영반 / 챌린지반
- 촬영 여부
- 영상 제공 여부
- 주차 가능 여부
- 탈의실 여부
- 최소 개강 인원
- 신청 마감 시간
```

### 운영 정책

```txt
- 포인트 유효기간
- 수업 취소 시 환불 비율
- 당일 취소 가능 여부
- 노쇼 처리 기준
- 신청 마감 기준
- 장소 변경 시 알림 방식
- 수업 확정/취소 알림 방식
```

### 관리자 기능 확장

```txt
- 공지사항 등록/수정/삭제
- 수업별 출석 체크
- QR 입장권 검증
- 회원 메모
- 포인트 이력 엑셀 다운로드
- 신청자 명단 다운로드
- 월별 매출/포인트 충전 통계
- 인스타그램 링크/공지 배너 관리
```

### 알림/문의

```txt
- 인스타그램 DM 연결
- 카카오톡 오픈채팅 연결
- 수업 신청 완료 알림
- 수업 하루 전 리마인드 알림
- 장소 변경 알림
```

---

## 13. 구현 우선순위

1차 구현에서는 아래를 우선으로 해 주세요.

```txt
1. 사용자 폴더와 관리자 폴더가 분리된 프로젝트 구조
2. PC·모바일 반응형 레이아웃
3. 사용자 메인 페이지
4. 수강신청 페이지 + 포인트 차감 목업
5. 마이페이지 + 신청 수업/수강 이력/포인트 이력
6. 로그인 목업 + 관리자 접근 분기
7. 관리자 회원관리 + 포인트 증감
8. 관리자 강의관리 + 강좌 CRUD + 신청자 확인
```

2차 확장 기능은 아래로 남겨도 됩니다.

```txt
- 공지사항 관리
- QR 검증 실제 처리
- 실제 결제/입금 확인 연동
- 실제 로그인/회원가입
- 백엔드 API 연동
- 엑셀 다운로드
- 알림톡/문자/DM 자동화
```

---

## 14. 개발 시 주의사항

```txt
- 목업이지만 실제 서비스처럼 보이도록 완성도 있게 구현해 주세요.
- 사용자 화면과 관리자 화면은 pages/components/layouts/routes/styles 기준으로 반드시 폴더를 분리해 주세요.
- 포인트는 항상 천 단위 콤마를 적용해 표시해 주세요. 예: 100,000P
- 날짜와 시간은 사용자가 읽기 쉬운 형식으로 표시해 주세요. 예: 2026.06.12 금 20:00 - 21:30
- 1:1 개인반은 결제 버튼이 아니라 직접문의 버튼으로 처리해 주세요.
- 강사는 모든 화면에서 라니쌤 1명으로 통일해 주세요.
- 강좌의 장소와 시간은 고정값이 아니라 강좌별 데이터에서 읽어오도록 구현해 주세요.
- 관리자 화면은 사용자 화면과 구분되도록 살짝 더 대시보드 느낌을 주세요.
- 다만 브랜드 컬러 #B9375D는 관리자 화면에서도 유지해 주세요.
- 모바일에서는 터치 영역을 충분히 크게 잡아 주세요.
- PC에서는 너무 넓게 퍼지지 않도록 max-width와 grid를 적절히 사용해 주세요.
```

---

## 15. 최종 산출물 기준

Claude Code / Codex는 다음 결과를 만들어 주세요.

```txt
- React + JavaScript 기반 화면 구현
- 사용자 영역과 관리자 영역이 분리된 폴더 구조
- 사용자 페이지 3개: 메인 / 수강신청 / 마이페이지
- 로그인 페이지 1개
- 관리자 페이지 3개: 대시보드 / 회원관리 / 강의관리
- mock data 파일 구성
- 반응형 CSS 적용
- 포인트 충전·차감·사용 이력 목업 동작
- 강좌 신청/취소 목업 동작
- 관리자 강좌 추가/수정/삭제 목업 동작
- 관리자 회원 포인트 조정 목업 동작
```

---

## 16. 한 줄 요약

**라니댄스는 사용자가 포인트로 K-POP 댄스 수업을 신청하고, 관리자가 회원 포인트와 강좌를 관리하는 PC·모바일 반응형 웹 서비스입니다. 강사는 라니쌤 1명이며, 1:1 개인반은 직접문의 방식으로 운영합니다.**

---

# v5 추가 요구사항: 소셜 로그인 + 지도 연동 + 위치 기반 강좌 데이터 구체화

> 이번 v5에서는 기존 v4 문서에 다음 내용을 추가합니다.
>
> - 사용자 로그인은 일반 아이디/비밀번호가 아니라 **네이버 로그인 / 카카오 로그인** 중심으로 설계합니다.
> - 실제 연동 전에는 mock OAuth 로그인으로 구현하고, 추후 실제 OAuth 연동이 가능하도록 데이터 구조와 파일 구조를 미리 분리합니다.
> - 강좌 장소는 매번 달라질 수 있으므로 강좌 데이터에 **주소, 좌표, 지도 링크, 지도 제공자, 장소 안내 문구**를 포함합니다.
> - 사용자 화면에서는 강좌 상세와 마이페이지 신청 수업에서 **네이버지도 / 카카오지도 바로가기**를 제공합니다.
> - 필요 시 임베디드 지도는 Kakao Maps 또는 Naver Maps JavaScript SDK로 교체 가능하도록 컴포넌트 구조를 준비합니다.

---

## 27. 로그인 정책 변경: 네이버 / 카카오 소셜 로그인 중심

### 27-1. 로그인 방식

라니댄스의 사용자 로그인은 일반 아이디/비밀번호 방식이 아니라 아래 소셜 로그인 방식으로 설계합니다.

```txt
지원 로그인 방식
- 카카오 로그인
- 네이버 로그인

목업 단계
- 실제 OAuth API를 호출하지 않는다.
- `mockSocialLogin(provider)` 함수를 만들어 카카오/네이버 로그인 버튼 클릭 시 mock user로 로그인 처리한다.

실제 연동 단계
- 카카오/네이버 개발자센터에서 앱을 생성한다.
- Redirect URI / Callback URL을 등록한다.
- 프론트에서 인가 코드 요청 URL로 이동한다.
- 백엔드에서 authorization code를 받아 access token을 발급받는다.
- 백엔드에서 사용자 정보를 조회하고 자체 서비스 회원으로 가입/로그인 처리한다.
```

> 카카오 로그인은 인가 코드 요청 → 토큰 요청 → 사용자 정보 조회 흐름으로 처리되며, 서비스 로그인 처리는 서비스 측에서 자체 구현해야 합니다. 카카오 로그인 사용 시 Redirect URI 등록이 필수입니다.  
> 네이버 로그인도 OAuth 2.0 기반이며, 애플리케이션 설정의 Callback URL과 실제 서비스 Callback URL을 맞춰야 합니다.

### 27-2. 로그인 화면 UI 요구사항

`/login` 페이지를 추가합니다.

```txt
페이지 경로: /login
파일 위치 예시: src/pages/user/LoginPage.jsx
```

화면 구성은 다음과 같습니다.

```txt
- 상단 로고: Lany Dance
- 설명 문구: "라니댄스 수강신청은 소셜 로그인 후 이용할 수 있어요."
- 카카오 로그인 버튼
  - 배경색: #FEE500
  - 텍스트: 카카오로 시작하기
  - 텍스트 색상: #191919
- 네이버 로그인 버튼
  - 배경색: #03C75A
  - 텍스트: 네이버로 시작하기
  - 텍스트 색상: #FFFFFF
- 하단 안내 문구
  - "로그인 시 이용약관 및 개인정보 처리방침에 동의한 것으로 간주됩니다."
- 관리자 로그인 진입 링크
  - "관리자이신가요? 관리자 로그인"
  - 또는 별도 경로 `/admin/login`
```

### 27-3. 사용자 정보 데이터 구조 변경

소셜 로그인 기반이므로 `mockUsers.js`는 아래 구조를 사용합니다.

```js
export const mockUsers = [
  {
    id: 'user-001',
    role: 'user',
    provider: 'kakao', // kakao | naver
    providerId: 'kakao_39201920',
    name: '김라니',
    nickname: '라니회원',
    email: 'rani@example.com',
    phone: '010-1234-5678',
    profileImage: '/assets/images/profiles/user-001.png',
    instagramId: '@lany_dance',
    pointBalance: 100000,
    status: 'active', // active | inactive | blocked
    joinedAt: '2026-06-01T10:00:00',
    lastLoginAt: '2026-06-06T09:30:00',
    marketingAgreed: true,
    termsAgreed: true,
    privacyAgreed: true,
  },
];
```

### 27-4. Auth Context 요구사항

`src/store/AuthContext.jsx` 또는 `src/contexts/AuthContext.jsx`를 생성합니다.

```js
const authState = {
  isLoggedIn: false,
  currentUser: null,
  role: null, // user | admin
};
```

필요 함수는 다음과 같습니다.

```txt
- loginWithSocial(provider)
- adminLogin(adminId, password)
- logout()
- isAdmin()
- requireUserLogin()
- requireAdminLogin()
```

목업 단계 동작 기준은 다음과 같습니다.

```txt
- 카카오 로그인 버튼 클릭 → mockUsers 중 provider가 kakao인 첫 번째 user로 로그인
- 네이버 로그인 버튼 클릭 → mockUsers 중 provider가 naver인 첫 번째 user로 로그인
- 로그인 후 이전 페이지 또는 `/mypage`로 이동
- 로그아웃 시 currentUser 초기화 후 메인 페이지로 이동
```

### 27-5. 관리자 로그인은 소셜 로그인과 분리

관리자는 네이버/카카오 로그인이 아니라 별도 관리자 로그인으로 처리합니다.

```txt
관리자 로그인 경로: /admin/login
관리자 접근 경로: /admin
```

목업 관리자 계정 예시:

```js
export const mockAdmins = [
  {
    id: 'admin-001',
    role: 'admin',
    name: '라니쌤',
    loginId: 'admin',
    password: '1234',
    createdAt: '2026-06-01T00:00:00',
  },
];
```

주의:

```txt
- 실제 서비스에서는 관리자 비밀번호를 프론트에 저장하면 안 된다.
- 현재는 목업이므로 mockAdmins에 저장하지만, 실제 배포 단계에서는 반드시 백엔드 인증으로 교체한다.
```

---

## 28. 실제 OAuth 연동을 고려한 환경변수 구조

목업 단계에서는 실제 키를 사용하지 않지만, 추후 연동을 위해 `.env.example`을 추가합니다.

```txt
VITE_KAKAO_REST_API_KEY=your_kakao_rest_api_key
VITE_KAKAO_JAVASCRIPT_KEY=your_kakao_javascript_key
VITE_KAKAO_REDIRECT_URI=http://localhost:5173/auth/kakao/callback

VITE_NAVER_CLIENT_ID=your_naver_client_id
VITE_NAVER_CALLBACK_URL=http://localhost:5173/auth/naver/callback

VITE_KAKAO_MAP_KEY=your_kakao_javascript_key
VITE_NAVER_MAP_CLIENT_ID=your_naver_map_client_id
```

### 28-1. OAuth 관련 파일 구조

```txt
src/
  services/
    auth/
      socialAuth.mock.js
      kakaoAuth.service.js
      naverAuth.service.js

  pages/
    user/
      LoginPage.jsx
      OAuthCallbackPage.jsx

  utils/
    oauth.js
```

### 28-2. 목업 OAuth 함수 예시

```js
// src/services/auth/socialAuth.mock.js
import { mockUsers } from '../../mocks/mockUsers';

export function mockSocialLogin(provider) {
  const user = mockUsers.find((item) => item.provider === provider && item.role === 'user');

  if (!user) {
    throw new Error(`${provider} mock user not found`);
  }

  return {
    accessToken: `mock-${provider}-access-token`,
    user,
  };
}
```

### 28-3. 실제 연동 시 라우팅 예시

```txt
카카오 로그인 시작
- /login에서 카카오 버튼 클릭
- Kakao authorization URL로 이동
- 인증 성공 후 /auth/kakao/callback?code=... 로 돌아옴
- 백엔드 API에 code 전달
- 백엔드가 access token 발급 및 사용자 정보 조회
- 프론트는 서비스 JWT 또는 세션 결과를 받아 로그인 처리

네이버 로그인 시작
- /login에서 네이버 버튼 클릭
- Naver authorization URL로 이동
- 인증 성공 후 /auth/naver/callback?code=...&state=... 로 돌아옴
- 백엔드 API에 code, state 전달
- 백엔드가 access token 발급 및 사용자 정보 조회
- 프론트는 서비스 JWT 또는 세션 결과를 받아 로그인 처리
```

실제 서비스에서는 보안을 위해 access token 발급과 사용자 정보 조회는 프론트 단독이 아니라 백엔드에서 처리하는 것을 권장합니다.

---

## 29. 강좌 장소 데이터 구조: 네이버지도 / 카카오지도 연동 고려

라니댄스 강좌는 장소와 시간이 매번 달라질 수 있으므로 강좌 데이터는 고정 시간표가 아니라 **개별 강좌 단위**로 설계합니다.

### 29-1. 강좌 데이터 구조 확장

`mockClasses.js`의 각 강좌는 아래 필드를 포함해야 합니다.

```js
export const mockClasses = [
  {
    id: 'class-001',
    title: 'AESPA - Whiplash',
    artist: 'AESPA',
    songTitle: 'Whiplash',
    classType: 'weekday', // weekday | weekend | group | private
    instructorName: '라니쌤',
    date: '2026-06-12',
    dayLabel: '금요일',
    startTime: '20:00',
    endTime: '21:30',
    pricePoint: 30000,
    capacity: 8,
    registeredCount: 5,
    status: 'open', // open | almost_full | full | closed | canceled
    levelLabel: '입문/초급',
    thumbnailImage: '/assets/images/covers/whiplash.png',

    location: {
      name: '홍대 연습실 A룸',
      address: '서울 마포구 어울마당로 00 지하 1층',
      detailAddress: 'A룸',
      latitude: 37.5563,
      longitude: 126.9236,
      placeNote: '홍대입구역 9번 출구 도보 5분, 건물 지하 1층',
      mapProvider: 'kakao', // kakao | naver | both
      kakaoMapUrl: 'https://map.kakao.com/link/map/홍대 연습실 A룸,37.5563,126.9236',
      kakaoDirectionUrl: 'https://map.kakao.com/link/to/홍대 연습실 A룸,37.5563,126.9236',
      naverMapUrl: 'https://map.naver.com/p/search/서울 마포구 어울마당로 00',
      naverDirectionUrl: 'https://map.naver.com/p/directions/-/37.5563,126.9236',
    },

    description: '강한 비트와 포인트 안무를 중심으로 배우는 K-POP 클래스입니다.',
    supplies: ['편한 운동화', '물', '개인 수건'],
    notice: '수업 시작 10분 전까지 도착해 주세요.',
    createdAt: '2026-06-01T10:00:00',
    updatedAt: '2026-06-01T10:00:00',
  },
];
```

### 29-2. 장소 정보 표시 UI

강좌 카드와 강좌 상세 화면에는 장소 정보를 반드시 표시합니다.

```txt
강좌 카드
- 장소명
- 지역 또는 역 정보
- 날짜 / 시작 시간 / 종료 시간
- 잔여 인원

강좌 상세 페이지
- 장소명
- 전체 주소
- 상세 위치 안내
- 지도 미리보기 또는 지도 버튼
- 카카오지도 보기 버튼
- 네이버지도 보기 버튼
- 길찾기 버튼
```

### 29-3. 지도 버튼 정책

지도 임베드 구현 전에는 우선 외부 지도 링크 버튼을 사용합니다.

```txt
지도 버튼 우선순위
1. 카카오지도 보기
2. 네이버지도 보기
3. 길찾기
```

버튼 문구 예시:

```txt
- 카카오지도에서 보기
- 네이버지도에서 보기
- 길찾기 열기
```

모바일에서는 지도 앱 또는 모바일 웹 지도가 열릴 수 있도록 `target="_blank"` 링크로 처리합니다.

```jsx
<a href={classItem.location.kakaoMapUrl} target="_blank" rel="noreferrer">
  카카오지도에서 보기
</a>

<a href={classItem.location.naverMapUrl} target="_blank" rel="noreferrer">
  네이버지도에서 보기
</a>
```

---

## 30. 지도 컴포넌트 설계

실제 지도 SDK 연동 전에는 `MapPreview` 컴포넌트를 목업으로 구현하고, 이후 Kakao/Naver SDK 컴포넌트로 교체 가능하게 설계합니다.

### 30-1. 파일 구조

```txt
src/
  components/
    common/
      map/
        MapPreview.jsx
        KakaoMapView.jsx
        NaverMapView.jsx
        MapLinkButtons.jsx
```

### 30-2. MapPreview 목업 컴포넌트

목업 단계에서는 실제 지도 SDK를 로드하지 않고, 장소 정보를 보여주는 카드형 컴포넌트로 구현합니다.

```jsx
function MapPreview({ location }) {
  return (
    <section className="map-preview-card">
      <div className="map-preview-placeholder">
        <span>지도 미리보기</span>
      </div>

      <div className="map-location-info">
        <strong>{location.name}</strong>
        <p>{location.address}</p>
        <p>{location.placeNote}</p>
      </div>

      <div className="map-actions">
        <a href={location.kakaoMapUrl} target="_blank" rel="noreferrer">카카오지도</a>
        <a href={location.naverMapUrl} target="_blank" rel="noreferrer">네이버지도</a>
      </div>
    </section>
  );
}
```

### 30-3. KakaoMapView 실제 연동 기준

카카오 지도 Web API는 JavaScript Key와 등록된 JavaScript SDK 도메인이 필요합니다. 지도 생성은 `kakao.maps.Map(container, options)` 형태로 DOM 요소에 지도를 생성합니다.

실제 연동 단계에서만 아래 구조로 구현합니다.

```jsx
function KakaoMapView({ latitude, longitude, level = 3 }) {
  // 실제 구현 시 Kakao Maps SDK script를 로드한 뒤
  // kakao.maps.Map으로 지도 객체 생성
  return <div id="kakao-map" className="map-view" />;
}
```

실제 연동 체크리스트:

```txt
- Kakao Developers 앱 생성
- JavaScript Key 확인
- JavaScript SDK 도메인 등록
- VITE_KAKAO_MAP_KEY 설정
- SDK script 로드
- kakao.maps.LatLng(latitude, longitude) 사용
- kakao.maps.Map 생성
- marker 표시
```

### 30-4. NaverMapView 실제 연동 기준

NAVER Maps API v3는 JavaScript 기반 지도 플랫폼이며 PC와 모바일 환경에 최적화되어 있습니다. 실제 연동 시 `naver.maps.Map`으로 지도 인스턴스를 생성하는 구조로 준비합니다.

```jsx
function NaverMapView({ latitude, longitude, zoom = 16 }) {
  // 실제 구현 시 Naver Maps SDK script를 로드한 뒤
  // naver.maps.Map으로 지도 객체 생성
  return <div id="naver-map" className="map-view" />;
}
```

실제 연동 체크리스트:

```txt
- Naver Cloud Platform에서 Maps API 이용 신청
- Maps JavaScript API 사용 설정
- Client ID 확인
- Web 서비스 URL / 도메인 설정
- VITE_NAVER_MAP_CLIENT_ID 설정
- SDK script 로드
- naver.maps.LatLng(latitude, longitude) 사용
- naver.maps.Map 생성
- marker 표시
```

---

## 31. 강좌 상세 페이지 추가

기존 강좌 목록만으로는 장소와 시간 변동 정보를 충분히 전달하기 어렵습니다. 따라서 `ClassDetailPage`를 추가합니다.

```txt
경로: /classes/:classId
파일: src/pages/user/ClassDetailPage.jsx
```

### 31-1. 강좌 상세 페이지 구성

```txt
- 상단 이미지 또는 커버 영역
- 곡명 / 아티스트
- 수업 유형: 평일반 / 주말반 / 단체반 / 1:1 개인반
- 강사: 라니쌤
- 수업 날짜
- 수업 시간
- 수업 장소명
- 주소
- 지도 미리보기
- 카카오지도 보기 버튼
- 네이버지도 보기 버튼
- 수업 가격 포인트
- 정원 / 신청 인원 / 잔여 인원
- 준비물
- 주의사항
- 수강 신청 버튼 또는 직접문의 버튼
```

### 31-2. 수강 신청 버튼 조건

```txt
1:1 개인반
- 버튼 문구: 직접문의
- 클릭 시 인스타그램 DM 또는 1:1 문의 페이지로 이동
- 포인트 즉시 차감 없음

평일반 / 주말반 / 단체반
- 버튼 문구: 포인트로 수강신청
- 보유 포인트가 부족하면 신청 불가
- 정원이 가득 차면 신청 불가
- 신청 성공 시 포인트 차감 및 마이페이지에 표시
```

---

## 32. 인스타그램 링크 및 직접문의 흐름

라니댄스는 인스타그램 문의 흐름을 중요하게 둡니다.

### 32-1. 전역 상수

```js
export const studioLinks = {
  instagram: 'https://www.instagram.com/lany_dance',
  youtube: 'https://www.youtube.com/@lanydance',
  kakaoChannel: '',
};
```

실제 인스타그램 계정 URL은 추후 정확한 주소로 교체합니다.

### 32-2. 직접문의 버튼 정책

직접문의가 필요한 경우는 아래와 같습니다.

```txt
- 1:1 개인반 신청
- 장소/시간 조율이 필요한 수업
- 포인트 충전 전 문의
- 환불/취소 관련 문의
```

버튼 클릭 시 우선순위:

```txt
1. 인스타그램 DM 링크 열기
2. 서비스 내부 1:1 문의 페이지로 이동
3. 카카오채널이 생기면 카카오채널 링크 추가
```

UI 문구 예시:

```txt
- 1:1 개인반은 라니쌤과 일정 조율 후 진행됩니다.
- 인스타그램 DM으로 희망 날짜와 곡을 보내주세요.
- 직접문의하기
```

---

## 33. 포인트 충전과 소셜 로그인 연결 정책

포인트는 소셜 로그인한 회원 계정 기준으로 관리합니다.

```txt
- 포인트 잔액은 user.id 기준으로 저장한다.
- providerId가 달라도 최종 서비스 user.id를 기준으로 포인트를 관리한다.
- 같은 사람이 카카오/네이버를 각각 사용할 수 있으므로 실제 서비스에서는 휴대폰 번호 기준 계정 통합 정책이 필요하다.
```

목업 단계에서는 계정 통합 기능을 구현하지 않지만, MD에 TODO로 남깁니다.

```txt
TODO: 실제 서비스 전환 시 계정 통합 정책 필요
- 동일 휴대폰 번호로 가입한 네이버/카카오 계정 통합 여부
- 기존 포인트 이전 처리
- 중복 가입 방지
```

---

## 34. 관리자 화면에 추가할 소셜/지도 관련 관리 항목

### 34-1. 회원관리 추가 표시 항목

관리자 회원관리 목록과 상세에는 아래 항목을 표시합니다.

```txt
- 가입 경로: kakao / naver
- 소셜 닉네임
- 이메일
- 휴대폰 번호
- 인스타그램 ID
- 가입일
- 최근 로그인일
- 보유 포인트
- 회원 상태
```

### 34-2. 강좌관리 추가 입력 항목

관리자가 강좌를 추가/수정할 때 장소 정보를 입력할 수 있어야 합니다.

```txt
강좌 장소 입력 필드
- 장소명
- 주소
- 상세주소
- 위도
- 경도
- 장소 안내 문구
- 카카오지도 URL
- 네이버지도 URL
- 길찾기 URL
```

목업 단계에서는 위도/경도를 직접 입력하도록 두고, 실제 서비스에서는 주소 검색 API 또는 지도 검색 API로 자동 입력되도록 확장할 수 있습니다.

### 34-3. 관리자 강좌 등록 폼 예시

```txt
기본 정보
- 곡명
- 아티스트
- 수업 유형
- 수업 설명
- 대표 이미지

일정 정보
- 날짜
- 시작 시간
- 종료 시간

장소 정보
- 장소명
- 주소
- 상세주소
- 위도
- 경도
- 지도 링크

운영 정보
- 정원
- 수강 포인트
- 상태
- 준비물
- 주의사항
```

---

## 35. 실제 개발 시 우선순위

Claude Code / Codex는 아래 순서로 구현합니다.

```txt
1. 기존 v4 폴더 구조 유지
2. LoginPage 추가
3. AuthContext에 mock social login 추가
4. mockUsers에 provider/providerId 추가
5. 강좌 데이터에 location 객체 추가
6. ClassDetailPage 추가
7. MapPreview / MapLinkButtons 컴포넌트 추가
8. 관리자 강좌 등록/수정 폼에 장소 입력 필드 추가
9. 마이페이지 신청 수업 카드에 장소와 지도 버튼 추가
10. README 또는 주석에 실제 OAuth/지도 API 연동 TODO 정리
```

---

## 36. 공식 문서 참고 링크

실제 연동 시 아래 공식 문서를 기준으로 확인합니다.

```txt
카카오 로그인 REST API
https://developers.kakao.com/docs/ko/kakaologin/rest-api

카카오 로그인 Redirect URI 설정
https://developers.kakao.com/docs/ko/kakaologin/prerequisite

네이버 로그인 개발가이드
https://developers.naver.com/docs/login/devguide/devguide.md

카카오 지도 Web API 가이드
https://apis.map.kakao.com/web/guide/

카카오 지도 Web API 문서
https://apis.map.kakao.com/web/documentation/

네이버 지도 API v3 문서
https://navermaps.github.io/maps.js.ncp/docs/
```

---

## 37. v5 최종 요약

이번 v5에서 구현 지시서에 추가된 핵심은 다음과 같습니다.

```txt
- 사용자 로그인은 네이버/카카오 소셜 로그인 중심
- 관리자 로그인은 별도 admin 로그인으로 분리
- 목업 단계에서는 mockSocialLogin으로 처리
- 실제 서비스에서는 OAuth code 교환과 token 처리는 백엔드에서 처리 권장
- 강좌 장소는 location 객체로 분리
- 카카오지도/네이버지도 외부 링크 버튼 제공
- 실제 지도 임베드는 MapPreview → KakaoMapView/NaverMapView로 교체 가능하게 설계
- 1:1 개인반은 포인트 차감 신청이 아니라 인스타그램 DM 또는 직접문의로 처리
- 관리자 강좌 등록/수정 폼에 장소·좌표·지도 링크 입력 필드 추가
```
