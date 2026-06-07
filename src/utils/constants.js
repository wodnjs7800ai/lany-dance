// Central place for English enum values and their Korean UI labels.
// Code always uses the English keys; screens render the Korean labels.

// ----- Class type -----
export const CLASS_TYPE = {
  ONEDAY: 'oneday',
  PRIVATE: 'private',
  MULTIWEEK: 'multiweek',
};

export const CLASS_TYPE_LABEL = {
  [CLASS_TYPE.ONEDAY]: '원데이 클래스',
  [CLASS_TYPE.PRIVATE]: '프라이빗 클래스',
  [CLASS_TYPE.MULTIWEEK]: 'N주 클래스',
};

// Order of category tabs on the registration page (counts added at runtime).
export const CLASS_TYPE_ORDER = [
  CLASS_TYPE.ONEDAY,
  CLASS_TYPE.PRIVATE,
  CLASS_TYPE.MULTIWEEK,
];

// ----- Class status -----
export const CLASS_STATUS = {
  OPEN: 'open',
  ALMOST_FULL: 'almostFull',
  CLOSED: 'closed',
  HIDDEN: 'hidden',
  INQUIRY_ONLY: 'inquiryOnly',
};

export const CLASS_STATUS_LABEL = {
  [CLASS_STATUS.OPEN]: '신청가능',
  [CLASS_STATUS.ALMOST_FULL]: '마감임박',
  [CLASS_STATUS.CLOSED]: '마감',
  [CLASS_STATUS.HIDDEN]: '숨김',
  [CLASS_STATUS.INQUIRY_ONLY]: '직접문의',
};

// ----- Registration status -----
export const REGISTRATION_STATUS = {
  REGISTERED: 'registered',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
};

export const REGISTRATION_STATUS_LABEL = {
  [REGISTRATION_STATUS.REGISTERED]: '신청완료',
  [REGISTRATION_STATUS.CANCELLED]: '취소',
  [REGISTRATION_STATUS.COMPLETED]: '수강완료',
};

// ----- Point history type -----
export const POINT_TYPE = {
  CHARGE: 'charge',
  USE: 'use',
  REFUND: 'refund',
  EVENT: 'event',
  ADJUST: 'adjust',
};

export const POINT_TYPE_LABEL = {
  [POINT_TYPE.CHARGE]: '충전',
  [POINT_TYPE.USE]: '사용',
  [POINT_TYPE.REFUND]: '환불',
  [POINT_TYPE.EVENT]: '이벤트 지급',
  [POINT_TYPE.ADJUST]: '관리자 조정',
};

// Filter tabs for point history (all + each type)
export const POINT_TYPE_TABS = [
  { value: 'all', label: '전체' },
  { value: POINT_TYPE.CHARGE, label: POINT_TYPE_LABEL.charge },
  { value: POINT_TYPE.USE, label: POINT_TYPE_LABEL.use },
  { value: POINT_TYPE.REFUND, label: POINT_TYPE_LABEL.refund },
  { value: POINT_TYPE.ADJUST, label: POINT_TYPE_LABEL.adjust },
];

// ----- Member status -----
export const MEMBER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  BLOCKED: 'blocked',
};

export const MEMBER_STATUS_LABEL = {
  [MEMBER_STATUS.ACTIVE]: '활성',
  [MEMBER_STATUS.INACTIVE]: '비활성',
  [MEMBER_STATUS.BLOCKED]: '차단',
};

// ----- Social provider -----
export const PROVIDER = {
  KAKAO: 'kakao',
  NAVER: 'naver',
};

export const PROVIDER_LABEL = {
  [PROVIDER.KAKAO]: '카카오',
  [PROVIDER.NAVER]: '네이버',
};

// ----- Roles -----
export const ROLE = {
  USER: 'user',
  ADMIN: 'admin',
};

// ----- Studio links -----
export const STUDIO_LINKS = {
  instagram: 'https://www.instagram.com/ranyssam_',
  youtube: 'https://www.youtube.com/@lanydance',
  kakaoChannel: 'https://pf.kakao.com/_lanydance',
};
