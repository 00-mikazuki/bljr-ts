"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Method Overriding', () => {
    class Employee {
        name;
        constructor(name) {
            this.name = name;
        }
        sayHello(name) {
            console.info(`Hello ${name}, my name is ${this.name}`);
        }
    }
    class Manager extends Employee {
        sayHello(name) {
            super.sayHello(name);
            console.info(`And, I am your manager`);
        }
    }
    it('should support', () => {
        const employee = new Employee("Yono");
        employee.sayHello("Budi");
        const manager = new Manager("Bakri");
        manager.sayHello("Dodo");
    });
});
