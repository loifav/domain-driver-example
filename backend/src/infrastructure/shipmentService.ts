export class ShipmentService {
  async ship(orderId: string): Promise<{ success: boolean; trackingId?: string }> {
    return { success: true, trackingId: 'track_' + Date.now() };
  }
}
