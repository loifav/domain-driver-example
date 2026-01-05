import { Product } from '../domain/product';
import { ID, Money } from '../domain/valueObjects';
import { ProductRepository } from '../domain/repositories';

export class ProductService {
  constructor(private repo: ProductRepository) {}

  async addProduct(id: ID, name: string, priceCents: number): Promise<void> {
    const p = new Product(id, name, new Money(priceCents, 'USD'));
    await this.repo.save(p);
  }

  async list() {
    return this.repo.findAll();
  }
}
