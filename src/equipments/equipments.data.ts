export interface Equipment {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'กล้อง Canon',
    type: 'camera',
    status: 'available',
    pricePerDay: 300,
    year: 2565,
  },
  {
    id: 2,
    name: 'กล้อง Sony',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 350,
    year: 2566,
  },
  {
    id: 3,
    name: 'โน้ตบุ๊ก Lenovo',
    type: 'laptop',
    status: 'available',
    pricePerDay: 500,
    year: 2567,
  },
  {
    id: 4,
    name: 'โน้ตบุ๊ก Dell',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 450,
    year: 2564,
  },
  {
    id: 5,
    name: 'เซนเซอร์วัดอุณหภูมิ',
    type: 'sensor',
    status: 'available',
    pricePerDay: 100,
    year: 2563,
  },
  {
    id: 6,
    name: 'เซนเซอร์ตรวจจับแสง',
    type: 'sensor',
    status: 'borrowed',
    pricePerDay: 120,
    year: 2565,
  },
  {
    id: 7,
    name: 'โปรเจกเตอร์ Epson',
    type: 'projector',
    status: 'available',
    pricePerDay: 400,
    year: 2566,
  },
  {
    id: 8,
    name: 'โปรเจกเตอร์ BenQ',
    type: 'projector',
    status: 'repair',
    pricePerDay: 380,
    year: 2562,
  },
  {
    id: 9,
    name: 'กล้อง Nikon',
    type: 'camera',
    status: 'available',
    pricePerDay: 320,
    year: 2567,
  },
  {
    id: 10,
    name: 'โน้ตบุ๊ก HP',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 480,
    year: 2568,
  },
];
