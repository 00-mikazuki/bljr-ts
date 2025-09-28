"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Abstract Class', () => {
    class Customer {
        id;
        constructor(id) {
            this.id = id;
        }
        hello() {
            console.info('Hello');
        }
    }
    class RegularCustomer extends Customer {
        name;
        constructor(id, name) {
            super(id);
            this.name = name;
        }
        sayHello(name) {
            console.info(`Hello ${name}, my name is ${this.name}`);
        }
    }
    it('should support', () => {
        // abstract class tdk dpt dibuat instance
        const customer1 = new RegularCustomer(1, "Yono");
        customer1.sayHello("Budi");
    });
});
