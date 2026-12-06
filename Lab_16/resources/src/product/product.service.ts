import { Injectable } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

@Injectable()
export class ProductService {
  products: Product[] = [
    { id: 1, name: 'Laptop', price: 55000, category: 'Electronics' },
    { id: 2, name: 'Mechanical Keyboard', price: 2500, category: 'Accessories' },
    { id: 3, name: 'USB-C Monitor', price: 18000, category: 'Electronics' },
  ];

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    return this.products.find((product) => product.id === id);
  }

  create(data: Omit<Product, 'id'>) {
    const nextId = this.products.length ? Math.max(...this.products.map((p) => p.id)) + 1 : 1;
    const product: Product = { id: nextId, ...data };
    this.products.push(product);
    return product;
  }

  update(id: number, data: Partial<Omit<Product, 'id'>>) {
    const product = this.findOne(id);
    if (!product) {
      return 'Product Not Found';
    }
    Object.assign(product, data);
    return product;
  }

  remove(id: number) {
    const index = this.products.findIndex((product) => product.id === id);
    if (index === -1) {
      return 'Product Not Found';
    }
    this.products.splice(index, 1);
    return 'Product Deleted Successfully';
  }
}
