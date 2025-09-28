describe('Inheritance', () => {

  // parent class
  class Employee {
    name: string;

    constructor(name: string) {
      this.name = name;
    }
  }

  class Manager extends Employee {}

  class Director extends Manager {}

  it('should support', () => {
    const employee = new Employee("Yono");
    console.info(employee.name);

    const manager = new Manager("Dodo");
    console.info(manager.name);

    const director = new Director("Rooney");
    console.info(director.name);

  });
  
})