describe('Relationship', () => {
  class Person {
    constructor(public name: string) {}
  }
  
  class Customer {
    constructor(public name: string) {}
  }

  it('should support', () => {
    // 2 object berbeda class tetapi secara properties dan method sama maka scara struktur Javascript object adalah sama (namun tidak direkomendasikan)
    const person: Person = new Customer("Yono");
  });
  
})