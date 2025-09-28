"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Interface', () => {
    class Person {
        name;
        constructor(name) {
            this.name = name;
        }
        sayHello(name) {
            console.info(`Hello ${name}, my name is ${this.name}`);
        }
    }
    it('should support inheritance', () => {
        const person = new Person("Yono");
        person.sayHello("Soni");
    });
});
