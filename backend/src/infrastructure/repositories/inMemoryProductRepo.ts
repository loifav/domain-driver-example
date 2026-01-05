import { ProductRepository } from '../../domain/repositories';
import { Product } from '../../domain/product';
import { ID } from '../../domain/valueObjects';

export class InMemoryProductRepo implements ProductRepository {
  private items = new Map<ID, Product>();
  async save(product: Product): Promise<void> {
    this.items.set(product.id, product);
  }
  async findById(id: ID): Promise<Product | null> {
    return this.items.get(id) ?? null;
  }
  async findAll(): Promise<Product[]> {
    return Array.from(this.items.values());
  }
}
