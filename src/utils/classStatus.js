import { CLASS_STATUS, CLASS_TYPE } from './constants';

// Remaining seats for a class (or session).
export function getRemainingSeats(item) {
  return Math.max(0, item.capacity - item.registeredCount);
}

// Derive a display status from capacity.
export function deriveStatus(classItem) {
  if (classItem.status === CLASS_STATUS.HIDDEN) return CLASS_STATUS.HIDDEN;
  const remaining = getRemainingSeats(classItem);
  if (remaining <= 0) return CLASS_STATUS.CLOSED;
  if (remaining <= 2) return CLASS_STATUS.ALMOST_FULL;
  return CLASS_STATUS.OPEN;
}

// Whether a class can currently be registered for with points.
export function isRegisterable(classItem) {
  const status = deriveStatus(classItem);
  return status === CLASS_STATUS.OPEN || status === CLASS_STATUS.ALMOST_FULL;
}

export function isMultiWeek(classItem) {
  return classItem.classType === CLASS_TYPE.MULTIWEEK;
}

// The amount of points required to register for a class.
export function getClassPrice(classItem) {
  if (isMultiWeek(classItem)) return classItem.packagePrice;
  return classItem.pricePoint || 0;
}
