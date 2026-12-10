
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // GET: ดูรายการจองทั้งหมด พร้อมแบ่งหน้าและกรองข้อมูล
  @Get()
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('room') room?: string,
    @Query('date') date?: string,
  ) {
    return this.bookingsService.findAll(
      Number(page),
      Number(limit),
      room,
      date,
    );
  }

  // GET: ค้นหาการจอง
  @Get('search')
  search(@Query('q') q: string) {
    return this.bookingsService.search(q);
  }

  // GET: ดูข้อมูลการจองตาม ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  // POST: เพิ่มรายการจอง
  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.bookingsService.create(dto);
  }

  // PATCH: แก้ไขรายการจอง
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  // DELETE: ลบรายการจอง
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.remove(id);
  }
}
