"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Class', () => {
    class Customer {
        constructor() {
            console.info("Create new customer");
        }
    }
    class Order {
    }
    it('should can create class', () => {
        const customer = new Customer();
        const order = new Order();
    });
    it('should can create cosntructors', () => {
        new Customer();
        new Customer();
    });
});
