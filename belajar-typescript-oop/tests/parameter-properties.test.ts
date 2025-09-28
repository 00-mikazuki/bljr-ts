describe('Parameter Properties', () => {
  class Person {
    constructor(public name: string = "") {}
  }


  it('should support', () => {
    const person = new Person("Oke");
    console.info(person.name);
  });
  
})