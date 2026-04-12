import {
  Controller, Get, Post, Put, Delete,
  Param, Body, Query, ParseIntPipe, UseGuards,
} from '@nestjs/common';
import { WaterBodiesService } from './water-bodies.service';
import { CreateWaterBodyDto } from './dto/create-water-body.dto';
import { UpdateWaterBodyDto } from './dto/update-water-body.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('water-bodies')
export class WaterBodiesController {
  constructor(private readonly waterBodiesService: WaterBodiesService) {}

  // Public routes
  @Get()
  findAll() {
    return this.waterBodiesService.findAll();
  }

  @Get('region')
  findByRegion(@Query('name') name: string) {
    return this.waterBodiesService.findByRegion(name);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.waterBodiesService.findById(id);
  }

  // Protected routes — only ADMIN
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post()
  create(@Body() dto: CreateWaterBodyDto) {
    return this.waterBodiesService.create(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWaterBodyDto,
  ) {
    return this.waterBodiesService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.waterBodiesService.remove(id);
  }
}