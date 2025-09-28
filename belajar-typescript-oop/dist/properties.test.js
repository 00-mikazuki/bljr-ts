"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Properties', () => {
    class Customer {
        id;
        name = "Guest";
        age;
        constructor(id, name) {
            this.id = id;
            this.name = name;
        }
        sayHello(name) {
            console.info(`Hello ${name}, my name is ${this.name}`);
        }
    }
    it('should can have properties', () => {
        const customer = new Customer(1, "Juan");
        customer.age = 20;
        console.info(customer);
    });
    it('should can have method', () => {
        const customer = new Customer(1, "Yono");
        customer.sayHello("Dono");
    });
});
