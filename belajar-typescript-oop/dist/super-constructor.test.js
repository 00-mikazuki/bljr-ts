"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Super Constructor', () => {
    class Person {
        name;
        constructor(name) {
            this.name = name;
        }
    }
    class Employee extends Person {
        department;
        constructor(name, department) {
            super(name);
            this.department = department;
        }
    }
    it('should support', () => {
        const employee = new Employee("Yono", "IT");
        console.info(employee.name);
        console.info(employee.department);
    });
});
