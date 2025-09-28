"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Polymorphism', () => {
    class Employee {
        name;
        constructor(name) {
            this.name = name;
        }
    }
    class Manager extends Employee {
    }
    class VicePresident extends Manager {
    }
    // function sayHello(employee: Employee): void {
    //   console.info(`Hello ${employee.name}`)
    // }
    function sayHello(employee) {
        if (employee instanceof VicePresident) {
            const vp = employee;
            console.info(`Hello VP ${vp.name}`);
        }
        else if (employee instanceof Manager) {
            const manager = employee;
            console.info(`Hello manager ${manager.name}`);
        }
        else {
            console.info(`Hello employee ${employee.name}`);
        }
    }
    function sayHelloWrong(employee) {
        if (employee instanceof Manager) {
            const manager = employee;
            console.info(`Hello manager ${manager.name}`);
        }
        else if (employee instanceof VicePresident) {
            const vp = employee;
            console.info(`Hello VP ${vp.name}`);
        }
        else {
            console.info(`Hello employee ${employee.name}`);
        }
    }
    it('should support', () => {
        let employee = new Employee("Yono");
        console.info(employee);
        employee = new Manager("Yono");
        console.info(employee);
        employee = new VicePresident("Yono");
        console.info(employee);
    });
    it('should support method parameter polymorphism', () => {
        sayHello(new Employee("Yono"));
        sayHello(new Manager("Andre"));
        sayHello(new VicePresident("Ajis"));
    });
    it('should support method parameter polymorphism wrong', () => {
        sayHelloWrong(new Employee("Yono"));
        sayHelloWrong(new Manager("Andre"));
        sayHelloWrong(new VicePresident("Ajis"));
    });
});
