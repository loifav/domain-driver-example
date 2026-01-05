import { Order } from '../domain/order';
import { ID, Money } from '../domain/valueObjects';
import { OrderRepository, ProductRepository } from '../domain/repositories';
import { PaymentGateway } from '../infrastructure/paymentGateway';
import { ShipmentService } from '../infrastructure/shipmentService';

export class OrderService {
  constructor(
    private orderRepo: OrderRepository,
    private productRepo: ProductRepository,
    private payment: PaymentGateway,
    private shipment: ShipmentService
  ) {}

  async createOrder(id: ID, items: { productId: ID; quantity: number }[]) {
    const enriched = await Promise.all(
      items.map(async (it) => {
        const p = await this.productRepo.findById(it.productId);
        if (!p) throw new Error('Product not found: ' + it.productId);
        return { productId: p.id, name: p.name, price: p.price, quantity: it.quantity };
      })
    );
    const order = new Order(id, enriched);
    await this.orderRepo.save(order);
    return order;
  }

  async payOrder(orderId: ID) {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new Error('Order not found');
    const amount = order.total();
    const res = await this.payment.charge(amount);
    if (res.success) {
      order.status = 'Paid';
      await this.orderRepo.save(order);
      return { success: true, transactionId: res.transactionId };
    }
    return { success: false };
  }

  async shipOrder(orderId: ID) {
    const order = await this.orderRepo.findById(orderId);
    if (!order) throw new Error('Order not found');
    if (order.status !== 'Paid') throw new Error('Order must be paid before shipping');
    const res = await this.shipment.ship(orderId);
    if (res.success) {
      order.status = 'Shipped';
      await this.orderRepo.save(order);
      return { success: true, trackingId: res.trackingId };
    }
    return { success: false };
  }
}
