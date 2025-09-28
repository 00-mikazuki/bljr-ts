"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Parameter Properties', () => {
    class Person {
        name;
        constructor(name = "") {
            this.name = name;
        }
    }
    it('should support', () => {
        const person = new Person("Oke");
        console.info(person.name);
    });
});
