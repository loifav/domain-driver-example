import { ID } from './valueObjects';
import { Product } from './product';
import { Order } from './order';

export interface ProductRepository {
  save(product: Product): Promise<void>;
  findById(id: ID): Promise<Product | null>;
  findAll(): Promise<Product[]>;
}

export interface OrderRepository {
  save(order: Order): Promise<void>;
  findById(id: ID): Promise<Order | null>;
}
