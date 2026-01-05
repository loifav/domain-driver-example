export class Money {
  constructor(public readonly amount: number, public readonly currency = 'USD') {
    if (amount < 0) throw new Error('Money amount cannot be negative');
  }
  add(other: Money) {
    if (other.currency !== this.currency) throw new Error('Currency mismatch');
    return new Money(this.amount + other.amount, this.currency);
  }
}

export type ID = string;
