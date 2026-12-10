export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวผัดหมู',
    shop: 'ร้านป้าพร',
    category: 'rice',
    price: 45,
    spicyLevel: 1,
  },
  {
    id: 2,
    name: 'ข้าวกะเพราไก่',
    shop: 'ร้านป้าพร',
    category: 'rice',
    price: 50,
    spicyLevel: 3,
  },
  {
    id: 3,
    name: 'ข้าวไข่เจียว',
    shop: 'ร้านลุงชัย',
    category: 'rice',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 4,
    name: 'ก๋วยเตี๋ยวหมู',
    shop: 'ร้านเส้นอร่อย',
    category: 'noodle',
    price: 50,
    spicyLevel: 2,
  },
  {
    id: 5,
    name: 'ก๋วยเตี๋ยวต้มยำ',
    shop: 'ร้านเส้นอร่อย',
    category: 'noodle',
    price: 55,
    spicyLevel: 5,
  },
  {
    id: 6,
    name: 'บะหมี่แห้ง',
    shop: 'ร้านลุงชัย',
    category: 'noodle',
    price: 45,
    spicyLevel: 1,
  },
  {
    id: 7,
    name: 'ชาเย็น',
    shop: 'ร้านเครื่องดื่ม',
    category: 'drink',
    price: 30,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'น้ำมะนาว',
    shop: 'ร้านเครื่องดื่ม',
    category: 'drink',
    price: 25,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'ขนมปังปิ้ง',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 25,
    spicyLevel: 0,
  },
  {
    id: 10,
    name: 'บัวลอย',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 40,
    spicyLevel: 0,
  },
];
