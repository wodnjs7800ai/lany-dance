// Format a point amount with thousands separators, e.g. 100000 -> "100,000P"
export function formatPoint(amount) {
  const value = Number(amount) || 0;
  return `${value.toLocaleString('ko-KR')}P`;
}

// Format with an explicit sign, e.g. +100,000P / -30,000P
export function formatSignedPoint(amount) {
  const value = Number(amount) || 0;
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toLocaleString('ko-KR')}P`;
}
