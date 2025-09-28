"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Instance Of', () => {
    class Employee {
    }
    ;
    class Manager {
    }
    ;
    const budi = new Employee();
    const toni = new Manager();
    it('should have problem using typeof', () => {
        console.info(typeof budi);
        console.info(typeof toni);
    });
    it('should support instanceof', () => {
        expect(budi instanceof Employee).toBe(true);
        expect(budi instanceof Manager).toBe(false);
        expect(toni instanceof Employee).toBe(false);
        expect(toni instanceof Manager).toBe(true);
    });
});
