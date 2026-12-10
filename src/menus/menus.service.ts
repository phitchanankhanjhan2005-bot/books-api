
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Menu, menus } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  private validate(data: Partial<Menu>, isCreate = false) {
    if (isCreate) {
      if (
        data.name === undefined ||
        data.shop === undefined ||
        data.category === undefined ||
        data.price === undefined ||
        data.spicyLevel === undefined
      ) {
        throw new BadRequestException('กรุณากรอกข้อมูลให้ครบทุกช่อง');
      }
    }

    if (data.name !== undefined &&
      (typeof data.name !== 'string' || data.name.trim().length < 1 || data.name.length > 120)) {
      throw new BadRequestException('name ต้องมีความยาว 1-120 ตัวอักษร');
    }

    if (data.shop !== undefined &&
      (typeof data.shop !== 'string' || data.shop.trim().length < 1 || data.shop.length > 60)) {
      throw new BadRequestException('shop ต้องมีความยาว 1-60 ตัวอักษร');
    }

    if (data.category !== undefined &&
      !['rice', 'noodle', 'drink', 'dessert'].includes(data.category)) {
      throw new BadRequestException('category ไม่ถูกต้อง');
    }

    if (data.price !== undefined &&
      (!Number.isInteger(data.price) || data.price < 10 || data.price > 500)) {
      throw new BadRequestException('price ต้องเป็นจำนวนเต็ม 10-500');
    }

    if (data.spicyLevel !== undefined &&
      (!Number.isInteger(data.spicyLevel) || data.spicyLevel < 0 || data.spicyLevel > 5)) {
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็ม 0-5');
    }
  }

  findAll(shop?: string, maxPrice?: number, page = 1, limit = 10) {
    let result = [...this.items];

    if (shop) {
      result = result.filter(item => item.shop.toLowerCase().includes(shop.toLowerCase()));
    }

    if (maxPrice !== undefined) {
      result = result.filter(item => item.price <= maxPrice);
    }

    const total = result.length;
    const start = (page - 1) * limit;

    return {
      data: result.slice(start, start + limit),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  search(keyword: string) {
    const q = keyword.toLowerCase();

    return this.items.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.shop.toLowerCase().includes(q),
    );
  }

  findOne(id: number) {
    const menu = this.items.find(item => item.id === id);

    if (!menu) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    return menu;
  }

  create(dto: CreateMenuDto) {
    this.validate(dto, true);

    const menu: Menu = {
      ...dto,
      id: this.nextId++,
    };

    this.items.push(menu);
    return menu;
  }

  update(id: number, dto: UpdateMenuDto) {
    const menu = this.findOne(id);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('กรุณาส่งข้อมูลที่ต้องการแก้ไข');
    }

    const updated = { ...menu, ...dto };
    this.validate(updated);

    Object.assign(menu, dto);
    return menu;
  }

  remove(id: number) {
    const index = this.items.findIndex(item => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    this.items.splice(index, 1);
  }
}
