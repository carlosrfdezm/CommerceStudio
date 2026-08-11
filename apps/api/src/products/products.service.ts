import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const existingProduct = await this.prisma.product.findFirst({
      where: {
        OR: [
          { slug: createProductDto.slug },
          { sku: createProductDto.sku },
        ],
      },
    });

    if (existingProduct) {
      if (existingProduct.slug === createProductDto.slug) {
        throw new ConflictException('El slug del producto ya existe');
      }

      if (existingProduct.sku === createProductDto.sku) {
        throw new ConflictException('El SKU del producto ya existe');
      }
    }

    const category = await this.prisma.category.findUnique({
      where: {
        id: createProductDto.categoryId,
      },
    });

    if (!category) {
      throw new NotFoundException('La categoría no existe');
    }

    const brand = await this.prisma.brand.findUnique({
      where: {
        id: createProductDto.brandId,
      },
    });

    if (!brand) {
      throw new NotFoundException('La marca no existe');
    }

    return this.prisma.product.create({
      data: {
        name: createProductDto.name,
        slug: createProductDto.slug,
        description: createProductDto.description,
        sku: createProductDto.sku,
        price: createProductDto.price,
        stock: createProductDto.stock,
        featured: createProductDto.featured ?? false,
        active: createProductDto.active ?? true,
        image: createProductDto.image,
        categoryId: createProductDto.categoryId,
        brandId: createProductDto.brandId,
      },
      include: {
        category: true,
        brand: true,
      },
    });
  }

  async findAll(filters?: {
  categoryId?: string;
  brandId?: string;
  featured?: boolean;
  search?: string;
  page?: number;
  limit?: number;
  }) {
    const page = filters?.page ?? 1;
    const limit = filters?.limit ?? 10;
    const skip = (page - 1) * limit;

    const where = {
      categoryId: filters?.categoryId,
      brandId: filters?.brandId,
      featured: filters?.featured,

      ...(filters?.search
        ? {
            OR: [
              {
                name: {
                  contains: filters.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                sku: {
                  contains: filters.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                description: {
                  contains: filters.search,
                  mode: 'insensitive' as const,
                },
              },
            ],
          }
        : {}),
    };

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        include: {
          category: true,
          brand: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),

      this.prisma.product.count({
        where,
      }),
    ]);

    return {
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: {
        id,
      },
      include: {
        category: true,
        brand: true,
      },
    });

    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    await this.findOne(id);

    if (updateProductDto.slug || updateProductDto.sku) {
      const existingProduct = await this.prisma.product.findFirst({
        where: {
          OR: [
            updateProductDto.slug
              ? { slug: updateProductDto.slug }
              : undefined,
            updateProductDto.sku
              ? { sku: updateProductDto.sku }
              : undefined,
          ].filter(Boolean) as object[],
          NOT: {
            id,
          },
        },
      });

      if (existingProduct) {
        if (
          updateProductDto.slug &&
          existingProduct.slug === updateProductDto.slug
        ) {
          throw new ConflictException('El slug del producto ya existe');
        }

        if (
          updateProductDto.sku &&
          existingProduct.sku === updateProductDto.sku
        ) {
          throw new ConflictException('El SKU del producto ya existe');
        }
      }
    }

    if (updateProductDto.categoryId) {
      const category = await this.prisma.category.findUnique({
        where: {
          id: updateProductDto.categoryId,
        },
      });

      if (!category) {
        throw new NotFoundException('La categoría no existe');
      }
    }

    if (updateProductDto.brandId) {
      const brand = await this.prisma.brand.findUnique({
        where: {
          id: updateProductDto.brandId,
        },
      });

      if (!brand) {
        throw new NotFoundException('La marca no existe');
      }
    }

    return this.prisma.product.update({
      where: {
        id,
      },
      data: updateProductDto,
      include: {
        category: true,
        brand: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.product.delete({
      where: {
        id,
      },
    });
  }
}