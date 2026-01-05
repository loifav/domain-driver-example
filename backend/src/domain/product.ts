import { Money, ID } from './valueObjects';

export class Product {
  constructor(public readonly id: ID, public name: string, public price: Money) {}
}
