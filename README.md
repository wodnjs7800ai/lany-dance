# Lany Dance (라니댄스)

오프라인 K-POP 댄스 스튜디오 웹 서비스의 **프론트엔드 목업** (React + JavaScript + Vite).
백엔드 연동 없이 mock data와 프론트 상태만으로 UI/UX 흐름을 확인합니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## 코드 컨벤션

- **코드는 영어, UI는 한글.** 변수/함수/파일명/주석/enum 값은 모두 영어로 작성하고,
  화면에 노출되는 문자열만 한글로 둡니다.
- enum의 한글 라벨은 [`src/utils/constants.js`](src/utils/constants.js)에서 매핑합니다.
  예: `classType: 'weekday'` → `CLASS_TYPE_LABEL.weekday` = `'평일반'`.
- 사용자/관리자 영역은 `pages` · `components` · `layouts` · `routes` · `styles` 기준으로 분리합니다.
- CSS 클래스 접두사: 사용자 `user-`, 관리자 `admin-`.

## 폴더 구조

```
src/
  app/         App.jsx, router.jsx
  routes/      userRoutes, adminRoutes, ProtectedRoute, AdminRoute
  layouts/     user/, admin/
  pages/       user/, admin/
  components/  common/, user/, admin/   (상세 구현 단계에서 채움)
  data/        mock* (users, admins, classes, registrations, pointHistories, studio)
  context/     AuthContext, AppDataContext  (사용자/관리자 공유 상태)
  services/    auth/socialAuth.mock.js
  hooks/       (상세 구현 단계에서 채움)
  utils/       constants, formatDate, formatPoint, classStatus
  styles/      variables, global, responsive, common, user, admin
```

## 상태 / 데이터

- 전역 상태는 두 Context로 관리:
  - `AuthContext` — 로그인 상태, 소셜 로그인(mock), 관리자 로그인.
  - `AppDataContext` — users / classes / registrations / pointHistories +
    포인트 증감, 수강신청·취소, 강좌 CRUD. 관리자 변경이 사용자 화면에 즉시 반영됩니다.

## 로그인 (목업)

- 사용자: `/login` 에서 카카오/네이버 버튼 → `mockSocialLogin(provider)`.
- 관리자: `/admin/login` (아이디 `admin` / 비밀번호 `1234`).

## 다음 작업 (TODO)

각 페이지/컴포넌트의 상세 UI 구현, MapPreview 등 지도 컴포넌트, 실제 OAuth·지도 SDK 연동
(`.env.example` 키 사용)은 다음 단계에서 진행합니다.
