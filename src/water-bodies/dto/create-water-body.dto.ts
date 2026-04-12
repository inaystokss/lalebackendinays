import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { WaterBodyType } from '@prisma/client';

export class CreateWaterBodyDto {
  @IsString()
  name: string;

  @IsEnum(WaterBodyType)
  type: WaterBodyType;

  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;

  @IsString()
  region: string;

  @IsOptional()
  @IsNumber()
  area?: number;

  @IsOptional()
  @IsNumber()
  depth?: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;
}