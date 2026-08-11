import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';

@Injectable()
export class BrandsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createBrandDto: CreateBrandDto) {
    const existingBrand = await this.prisma.brand.findUnique({
      where: {
        slug: createBrandDto.slug,
      },
    });

    if (existingBrand) {
      throw new ConflictException('El slug de la marca ya existe');
    }

    return this.prisma.brand.create({
      data: {
        name: createBrandDto.name,
        slug: createBrandDto.slug,
        description: createBrandDto.description,
      },
    });
  }

  async findAll() {
    return this.prisma.brand.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const brand = await this.prisma.brand.findUnique({
      where: {
        id,
      },
    });

    if (!brand) {
      throw new NotFoundException('Marca no encontrada');
    }

    return brand;
  }

  async update(id: string, updateBrandDto: UpdateBrandDto) {
    await this.findOne(id);

    if (updateBrandDto.slug) {
      const existingBrand = await this.prisma.brand.findFirst({
        where: {
          slug: updateBrandDto.slug,
          NOT: {
            id,
          },
        },
      });

      if (existingBrand) {
        throw new ConflictException('El slug de la marca ya existe');
      }
    }

    return this.prisma.brand.update({
      where: {
        id,
      },
      data: updateBrandDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.brand.delete({
      where: {
        id,
      },
    });
  }
}