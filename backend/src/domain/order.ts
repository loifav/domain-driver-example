import { ID, Money } from './valueObjects';

export type OrderStatus = 'Created' | 'Paid' | 'Shipped' | 'Cancelled';

export interface OrderItem {
  productId: ID;
  name: string;
  price: Money;
  quantity: number;
}

export class Order {
  public status: OrderStatus = 'Created';
  public createdAt: Date = new Date();
  constructor(public readonly id: ID, public items: OrderItem[]) {}

  total(): Money {
    const cents = this.items.reduce((s, it) => s + it.price.amount * it.quantity, 0);
    return new Money(cents, this.items[0]?.price.currency ?? 'USD');
  }
}
