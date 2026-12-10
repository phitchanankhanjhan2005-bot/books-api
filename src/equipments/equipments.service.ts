import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Equipment, equipments } from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  // ตรวจสอบข้อมูลอุปกรณ์
  private validate(data: Partial<Equipment>, isCreate = false) {
    if (isCreate) {
      if (
        data.name === undefined ||
        data.type === undefined ||
        data.status === undefined ||
        data.pricePerDay === undefined ||
        data.year === undefined
      ) {
        throw new BadRequestException('กรุณากรอกข้อมูลให้ครบทุกช่อง');
      }
    }

    if (data.name !== undefined) {
      if (
        typeof data.name !== 'string' ||
        data.name.trim().length < 1 ||
        data.name.length > 120
      ) {
        throw new BadRequestException('name ต้องมีความยาว 1-120 ตัวอักษร');
      }
    }

    if (data.type !== undefined) {
      if (!['camera', 'laptop', 'sensor', 'projector'].includes(data.type)) {
        throw new BadRequestException('type ไม่ถูกต้อง');
      }
    }

    if (data.status !== undefined) {
      if (!['available', 'borrowed', 'repair'].includes(data.status)) {
        throw new BadRequestException('status ไม่ถูกต้อง');
      }
    }

    if (data.pricePerDay !== undefined) {
      if (
        !Number.isInteger(data.pricePerDay) ||
        data.pricePerDay < 0 ||
        data.pricePerDay > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็ม 0-5000');
      }
    }

    if (data.year !== undefined) {
      if (
        !Number.isInteger(data.year) ||
        data.year < 2550 ||
        data.year > 2569
      ) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็ม 2550-2569');
      }
    }
  }

  // แสดงรายการอุปกรณ์ทั้งหมดและกรองข้อมูล
  findAll(type?: string, status?: string, page = 1, limit = 10) {
    let result = [...this.items];

    if (type) {
      result = result.filter((item) => item.type === type);
    }

    if (status) {
      result = result.filter((item) => item.status === status);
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

  // ค้นหาอุปกรณ์จากชื่อ
  search(keyword: string) {
    const q = keyword.toLowerCase();

    return this.items.filter((item) => item.name.toLowerCase().includes(q));
  }

  // ค้นหาอุปกรณ์จาก ID
  findOne(id: number) {
    const equipment = this.items.find((item) => item.id === id);

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    return equipment;
  }

  // เพิ่มอุปกรณ์ใหม่
  create(dto: CreateEquipmentDto) {
    this.validate(dto, true);

    const equipment: Equipment = {
      id: this.nextId++,
      ...dto,
    };

    this.items.push(equipment);

    return equipment;
  }

  // แก้ไขข้อมูลอุปกรณ์
  update(id: number, dto: UpdateEquipmentDto) {
    const equipment = this.findOne(id);

    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('กรุณาส่งข้อมูลที่ต้องการแก้ไข');
    }

    const updated = { ...equipment, ...dto };
    this.validate(updated);

    Object.assign(equipment, dto);

    return equipment;
  }

  // ลบอุปกรณ์
  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    this.items.splice(index, 1);
  }
}
