import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { mockUsers } from '../data/mockUsers';
import { mockClasses } from '../data/mockClasses';
import { mockRegistrations } from '../data/mockRegistrations';
import { mockPointHistories } from '../data/mockPointHistories';
import { POINT_TYPE, POINT_TYPE_LABEL, REGISTRATION_STATUS } from '../utils/constants';

const AppDataContext = createContext(null);

let idCounter = 1000;
const nextId = (prefix) => `${prefix}-${++idCounter}`;

export function AppDataProvider({ children }) {
  const [users, setUsers] = useState(mockUsers);
  const [classes, setClasses] = useState(mockClasses);
  const [registrations, setRegistrations] = useState(mockRegistrations);
  const [pointHistories, setPointHistories] = useState(mockPointHistories);

  // --- Point helpers ---

  // Core point mutation: applies a signed delta and records a history entry.
  const applyPointChange = useCallback((userId, type, delta, { title, memo } = {}) => {
    let balanceAfter = 0;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        balanceAfter = u.pointBalance + delta;
        return { ...u, pointBalance: balanceAfter };
      })
    );
    setPointHistories((prev) => [
      {
        id: nextId('point'),
        userId,
        type,
        amount: delta,
        balanceAfter,
        title: title || POINT_TYPE_LABEL[type],
        memo: memo || '',
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }, []);

  const addPoint = useCallback(
    (userId, amount, reason) =>
      applyPointChange(userId, POINT_TYPE.CHARGE, Math.abs(amount), {
        title: POINT_TYPE_LABEL.charge,
        memo: reason,
      }),
    [applyPointChange]
  );

  const subtractPoint = useCallback(
    (userId, amount, reason) =>
      applyPointChange(userId, POINT_TYPE.USE, -Math.abs(amount), {
        title: POINT_TYPE_LABEL.use,
        memo: reason,
      }),
    [applyPointChange]
  );

  // Generic admin adjustment: type comes from the modal (charge/refund/event/adjust...).
  const adjustPoint = useCallback(
    (userId, type, amount, reason) => {
      const signedTypes = [POINT_TYPE.USE];
      const signed = signedTypes.includes(type) ? -Math.abs(amount) : Math.abs(amount);
      applyPointChange(userId, type, signed, {
        title: POINT_TYPE_LABEL[type],
        memo: reason,
      });
    },
    [applyPointChange]
  );

  // --- Registration ---

  const registerClass = useCallback(
    (userId, classId) => {
      const classItem = classes.find((c) => c.id === classId);
      if (!classItem) return;
      const usedPoint = classItem.pricePoint || 0;

      setRegistrations((prev) => [
        ...prev,
        {
          id: nextId('reg'),
          userId,
          classId,
          registeredAt: new Date().toISOString(),
          usedPoint,
          status: REGISTRATION_STATUS.REGISTERED,
        },
      ]);
      setClasses((prev) =>
        prev.map((c) =>
          c.id === classId ? { ...c, registeredCount: c.registeredCount + 1 } : c
        )
      );
      applyPointChange(userId, POINT_TYPE.USE, -usedPoint, {
        title: POINT_TYPE_LABEL.use,
        memo: `${classItem.artist} - ${classItem.songTitle}`,
      });
    },
    [classes, applyPointChange]
  );

  const cancelClass = useCallback(
    (registrationId) => {
      const reg = registrations.find((r) => r.id === registrationId);
      if (!reg) return;
      const classItem = classes.find((c) => c.id === reg.classId);

      setRegistrations((prev) =>
        prev.map((r) =>
          r.id === registrationId ? { ...r, status: REGISTRATION_STATUS.CANCELLED } : r
        )
      );
      setClasses((prev) =>
        prev.map((c) =>
          c.id === reg.classId
            ? { ...c, registeredCount: Math.max(0, c.registeredCount - 1) }
            : c
        )
      );
      applyPointChange(reg.userId, POINT_TYPE.REFUND, Math.abs(reg.usedPoint), {
        title: POINT_TYPE_LABEL.refund,
        memo: classItem ? `${classItem.artist} - ${classItem.songTitle} 취소` : '수강 취소',
      });
    },
    [registrations, classes, applyPointChange]
  );

  const isRegistered = useCallback(
    (userId, classId) =>
      registrations.some(
        (r) =>
          r.userId === userId &&
          r.classId === classId &&
          r.status === REGISTRATION_STATUS.REGISTERED
      ),
    [registrations]
  );

  // --- Class CRUD ---

  const createClass = useCallback((classData) => {
    const now = new Date().toISOString();
    setClasses((prev) => [
      ...prev,
      {
        id: nextId('class'),
        registeredCount: 0,
        createdAt: now,
        updatedAt: now,
        ...classData,
      },
    ]);
  }, []);

  const updateClass = useCallback((classId, classData) => {
    setClasses((prev) =>
      prev.map((c) =>
        c.id === classId ? { ...c, ...classData, updatedAt: new Date().toISOString() } : c
      )
    );
  }, []);

  const deleteClass = useCallback((classId) => {
    setClasses((prev) => prev.filter((c) => c.id !== classId));
  }, []);

  const hideClass = useCallback((classId) => {
    setClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, status: 'hidden' } : c))
    );
  }, []);

  // --- Selectors ---
  const getUserById = useCallback((userId) => users.find((u) => u.id === userId), [users]);

  const value = useMemo(
    () => ({
      users,
      classes,
      registrations,
      pointHistories,
      addPoint,
      subtractPoint,
      adjustPoint,
      registerClass,
      cancelClass,
      isRegistered,
      createClass,
      updateClass,
      deleteClass,
      hideClass,
      getUserById,
    }),
    [
      users,
      classes,
      registrations,
      pointHistories,
      addPoint,
      subtractPoint,
      adjustPoint,
      registerClass,
      cancelClass,
      isRegistered,
      createClass,
      updateClass,
      deleteClass,
      hideClass,
      getUserById,
    ]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return ctx;
}
