import { Money } from '../domain/valueObjects';

export class PaymentGateway {
  async charge(amount: Money): Promise<{ success: boolean; transactionId?: string }> {
    // stub: pretend payment succeeds
    return { success: true, transactionId: 'tx_' + Date.now() };
  }
}
