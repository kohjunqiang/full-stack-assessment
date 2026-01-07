import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  async findOne(id: number): Promise<Product> {
    return this.productRepository.findOneBy({ id });
  }

  async create(productData: Partial<Product>): Promise<Product> {
    const product = this.productRepository.create(productData);
    return this.productRepository.save(product);
  }

  async exportAllProducts(): Promise<any[]> {
    const products = await this.productRepository.find();

    const formatted = products.map((product) => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      sku: product.sku,
      stockQuantity: product.stockQuantity,
      imageUrl: product.imageUrl,
      brand: product.brand,
      weight: product.weight,
      dimensions: product.dimensions,
      isActive: product.isActive,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    }));

    return formatted;
  }

  async getStats(): Promise<any> {
    const total = await this.productRepository.count();
    const activeCount = await this.productRepository.count({
      where: { isActive: true },
    });
    return {
      total,
      active: activeCount,
      inactive: total - activeCount,
    };
  }
}
