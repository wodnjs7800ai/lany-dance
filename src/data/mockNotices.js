// Studio notices.
// - `pinned` notice is shown in the top banner.
// - non-pinned notices are listed in the home "공지사항" section.
export const mockNotices = [
  {
    id: 'notice-001',
    tag: '공지',
    title: '6월 "RUDE" 2주반 오픈',
    body: '6월 신규 "RUDE" 2주반이 오픈되었어요! 수업 예약에서 일정을 확인하고 신청해 주세요.',
    createdAt: '2026-06-06',
    pinned: true,
  },
  {
    id: 'notice-002',
    tag: '공지',
    title: '수업 신청 방법',
    body:
      '먼저 마이페이지에서 [포인트 충전] 후\n' +
      '수업 일정에서 원하는 클래스의 [신청하기] 버튼을 눌러주세요.\n\n' +
      '보유 중인 포인트로 자동 결제됩니다!',
    createdAt: '2026-05-06',
    pinned: false,
  },
];

// Notices shown in the home "공지사항" section (banner notice excluded).
export const homeNotices = mockNotices
  .filter((n) => !n.pinned)
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

// Latest notice for the top banner (pinned first, then newest).
export const latestNotice =
  mockNotices.find((n) => n.pinned) ||
  [...mockNotices].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
