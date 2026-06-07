const WEEKDAY_KO = ['일', '월', '화', '수', '목', '금', '토'];

// "2026-06-12" -> "2026.06.12 (금)"
export function formatDate(dateStr) {
  if (!dateStr) return '일정 협의';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d} (${WEEKDAY_KO[date.getDay()]})`;
}

// "20:00", "21:30" -> "20:00 - 21:30"
export function formatTimeRange(startTime, endTime) {
  if (!startTime || !endTime) return '시간 협의';
  return `${startTime} - ${endTime}`;
}

// Full readable schedule, e.g. "2026.06.12 (금) 20:00 - 21:30"
export function formatSchedule(dateStr, startTime, endTime) {
  if (!dateStr) return '일정 협의 후 결정';
  return `${formatDate(dateStr)} ${formatTimeRange(startTime, endTime)}`;
}

// "2026-06-12" -> "06.12"
export function formatMonthDay(dateStr) {
  if (!dateStr) return '협의';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}.${d}`;
}

// "2026-06-12" -> "금요일"
export function formatWeekday(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '';
  return `${WEEKDAY_KO[date.getDay()]}요일`;
}

// "2026-06-06T10:20:00" -> "2026.06.06"
export function formatDateTime(isoStr) {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return isoStr;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}
