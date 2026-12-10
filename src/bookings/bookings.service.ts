import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { bookings, Booking } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private validate(data: CreateBookingDto) {
    const rooms = ['R301', 'R302', 'R401', 'R402'];

    if (!rooms.includes(data.room)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }

    if (!data.bookedBy || data.bookedBy.length > 80) {
      throw new BadRequestException('bookedBy ต้องมีความยาว 1-80 ตัวอักษร');
    }

    const parsedDate = new Date(`${data.date}T00:00:00.000Z`);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== data.date
    ) {
      throw new BadRequestException('date ต้องเป็นวันที่รูปแบบ YYYY-MM-DD');
    }

    if (
      !Number.isInteger(data.startHour) ||
      data.startHour < 8 ||
      data.startHour > 18
    ) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มระหว่าง 8-18');
    }

    if (!Number.isInteger(data.hours) || data.hours < 1 || data.hours > 4) {
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็มระหว่าง 1-4');
    }
  }

  findAll(page = 1, limit = 10, room?: string, date?: string) {
    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1
    ) {
      throw new BadRequestException('page และ limit ต้องเป็นจำนวนเต็มมากกว่า 0');
    }

    let result = [...bookings];

    if (room) result = result.filter((item) => item.room === room);
    if (date) result = result.filter((item) => item.date === date);

    const total = result.length;
    const totalPages = Math.ceil(total / limit);
    const data = result.slice((page - 1) * limit, page * limit);

    return {
      data,
      meta: { page, limit, total, totalPages },
    };
  }

  search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('กรุณาระบุคำค้นหา q');
    }

    const result = bookings.filter((item) =>
      item.bookedBy.toLowerCase().includes(q.toLowerCase()),
    );

    return { data: result, total: result.length };
  }

  findOne(id: number) {
    const booking = bookings.find((item) => item.id === id);
    if (!booking) throw new NotFoundException('ไม่พบข้อมูลการจอง');
    return booking;
  }

  create(dto: CreateBookingDto) {
    this.validate(dto);

    const newBooking: Booking = {
      id: Math.max(0, ...bookings.map((item) => item.id)) + 1,
      ...dto,
    };

    bookings.push(newBooking);
    return newBooking;
  }

  update(id: number, dto: UpdateBookingDto) {
    const booking = this.findOne(id);
    const updated = { ...booking, ...dto };

    this.validate(updated);
    Object.assign(booking, updated);

    return booking;
  }

  remove(id: number) {
    const index = bookings.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException('ไม่พบข้อมูลการจอง');

    const deleted = bookings.splice(index, 1);
    return { message: 'ลบข้อมูลการจองสำเร็จ', data: deleted[0] };
  }
}
