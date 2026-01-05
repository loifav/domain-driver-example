import { OrderRepository } from '../../domain/repositories';
import { Order } from '../../domain/order';
import { ID } from '../../domain/valueObjects';

export class InMemoryOrderRepo implements OrderRepository {
  private items = new Map<ID, Order>();
  async save(order: Order): Promise<void> {
    this.items.set(order.id, order);
  }
  async findById(id: ID): Promise<Order | null> {
    return this.items.get(id) ?? null;
  }
}
