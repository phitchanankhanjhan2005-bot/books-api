export interface Booking {
  id: number;
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'สมชาย',
    date: '2026-12-01',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R302',
    bookedBy: 'สมหญิง',
    date: '2026-12-01',
    startHour: 13,
    hours: 1,
  },
  {
    id: 3,
    room: 'R401',
    bookedBy: 'วิชัย',
    date: '2026-12-02',
    startHour: 10,
    hours: 3,
  },
  {
    id: 4,
    room: 'R402',
    bookedBy: 'มาลี',
    date: '2026-12-02',
    startHour: 14,
    hours: 2,
  },
  {
    id: 5,
    room: 'R301',
    bookedBy: 'กิตติ',
    date: '2026-12-03',
    startHour: 8,
    hours: 1,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'สุดา',
    date: '2026-12-03',
    startHour: 11,
    hours: 2,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'อนันต์',
    date: '2026-12-04',
    startHour: 15,
    hours: 1,
  },
  {
    id: 8,
    room: 'R402',
    bookedBy: 'นิดา',
    date: '2026-12-04',
    startHour: 9,
    hours: 4,
  },
  {
    id: 9,
    room: 'R301',
    bookedBy: 'ธนา',
    date: '2026-12-05',
    startHour: 13,
    hours: 2,
  },
  {
    id: 10,
    room: 'R302',
    bookedBy: 'พิมพ์',
    date: '2026-12-05',
    startHour: 10,
    hours: 1,
  },
];
