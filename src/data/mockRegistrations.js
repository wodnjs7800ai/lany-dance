// status: registered | cancelled | completed
export const mockRegistrations = [
  {
    id: 'reg-001',
    userId: 'user-001',
    classId: 'class-001',
    registeredAt: '2026-05-15T10:20:00',
    usedPoint: 30000,
    status: 'registered',
  },
  {
    id: 'reg-002',
    userId: 'user-001',
    classId: 'class-003',
    registeredAt: '2026-05-12T11:00:00',
    usedPoint: 30000,
    status: 'completed',
  },
  {
    id: 'reg-003',
    userId: 'user-002',
    classId: 'class-002',
    registeredAt: '2026-05-20T15:30:00',
    usedPoint: 28000,
    status: 'registered',
  },
];
