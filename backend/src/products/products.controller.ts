import { Controller, Get, Post, Body, Param, Res } from '@nestjs/common';
import { Response } from 'express';
import { ProductsService } from './products.service';
import { Product } from './product.entity';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async findAll(): Promise<Product[]> {
    return this.productsService.findAll();
  }

  @Get('stats')
  async getStats() {
    return this.productsService.getStats();
  }

  @Get('export')
  async exportProducts(@Res() res: Response) {
    try {
      const data = await this.productsService.exportAllProducts();

      res.setHeader('Content-Type', 'application/json');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename=products-export.json',
      );
      res.json(data);
    } catch (error) {
      console.error('Export failed:', error.message);
      res.status(500).json({
        error: 'Export failed',
        message: error.message,
      });
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Product> {
    return this.productsService.findOne(+id);
  }

  @Post()
  async create(@Body() productData: Partial<Product>): Promise<Product> {
    return this.productsService.create(productData);
  }
}
