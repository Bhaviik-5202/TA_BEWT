import { Controller, Get, Post, Put, Delete, Param } from '@nestjs/common';

@Controller('product')
export class ProductController {
  @Get()
  findAll() {
    return 'All Products';
  }

  @Get('helloWorld')
  helloWorld() {
    return 'hello world';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return 'Product Found: ' + id;
  }

  @Post()
  insert() {
    return 'Product Inserted Successfully';
  }

  @Put(':id')
  update(@Param('id') id: string) {
    return 'Product Updated: ' + id;
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return 'Product Deleted: ' + id;
  }
}
