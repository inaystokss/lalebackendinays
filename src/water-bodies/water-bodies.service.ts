import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWaterBodyDto } from './dto/create-water-body.dto';
import { UpdateWaterBodyDto } from './dto/update-water-body.dto';

@Injectable()
export class WaterBodiesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.waterBody.findMany({
      orderBy: { name: 'asc' },
      include: {
        passport: true,
        measurements: {
          orderBy: { date: 'desc' },
          take: 1,
        },
      },
    });
  }

  async findById(id: number) {
    const waterBody = await this.prisma.waterBody.findUnique({
      where: { id },
      include: {
        passport: true,
        measurements: {
          orderBy: { date: 'desc' },
        },
      },
    });
    if (!waterBody) {
      throw new NotFoundException(`Water body with id ${id} not found`);
    }
    return waterBody;
  }

  async findByRegion(region: string) {
    return this.prisma.waterBody.findMany({
      where: {
        region: { contains: region, mode: 'insensitive' },
      },
      orderBy: { name: 'asc' },
    });
  }

  async create(dto: CreateWaterBodyDto) {
    return this.prisma.waterBody.create({
      data: dto,
    });
  }

  async update(id: number, dto: UpdateWaterBodyDto) {
    await this.findById(id);
    return this.prisma.waterBody.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findById(id);
    return this.prisma.waterBody.delete({
      where: { id },
    });
  }
}