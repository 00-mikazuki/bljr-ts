"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Relationship', () => {
    class Person {
        name;
        constructor(name) {
            this.name = name;
        }
    }
    class Customer {
        name;
        constructor(name) {
            this.name = name;
        }
    }
    it('should support', () => {
        // 2 object berbeda class tetapi secara properties dan method sama maka scara struktur Javascript object adalah sama (namun tidak direkomendasikan)
        const person = new Customer("Yono");
    });
});
