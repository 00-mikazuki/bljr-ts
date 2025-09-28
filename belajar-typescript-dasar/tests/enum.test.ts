import { CustomerType, type Customer } from "../src/enum";

describe('Enum', () => {
  it('should support in typescrpt', () => {
    const customer: Customer = {
      id: 1,
      name: "Juan",
      type: CustomerType.GOLD
    };

    console.info(customer);
  });
  
})