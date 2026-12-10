
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

const MAX_LIMIT = 50;

@Controller({
  path: 'equipments',
  version: '1',
})
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // GET รายการอุปกรณ์ทั้งหมด พร้อมกรองและแบ่งหน้า
  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') pageText = '1',
    @Query('limit') limitText = '10',
  ) {
    if (type && !['camera', 'laptop', 'sensor', 'projector'].includes(type)) {
      throw new BadRequestException('type ไม่ถูกต้อง');
    }

    if (status && !['available', 'borrowed', 'repair'].includes(status)) {
      throw new BadRequestException('status ไม่ถูกต้อง');
    }

    const page = Number(pageText);
    const limit = Number(limitText);

    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
      throw new BadRequestException('limit ต้องเป็นจำนวนเต็มระหว่าง 1-50');
    }

    return this.equipmentsService.findAll(type, status, page, limit);
  }

  // GET ค้นหาอุปกรณ์จากชื่อ
  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }

    return this.equipmentsService.search(q);
  }

  // GET ค้นหาอุปกรณ์ตาม ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  // POST เพิ่มอุปกรณ์ใหม่
  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    return this.equipmentsService.create(dto);
  }

  // PATCH แก้ไขข้อมูลอุปกรณ์
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEquipmentDto,
  ) {
    return this.equipmentsService.update(id, dto);
  }

  // DELETE ลบอุปกรณ์
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.equipmentsService.remove(id);
  }
}
