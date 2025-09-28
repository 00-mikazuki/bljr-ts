"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
describe('Visibility', () => {
    class Counter {
        counter = 0;
        increment() {
            this.counter++;
        }
        getCounter() {
            return this.counter;
        }
    }
    class DoubleCounter extends Counter {
        increment() {
            this.counter += 2;
        }
    }
    it('should support private', () => {
        const counter = new Counter();
        counter.increment();
        counter.increment();
        counter.increment();
        console.info(counter.getCounter());
    });
    it('should support protected', () => {
        const doubleCounter = new DoubleCounter();
        doubleCounter.increment();
        doubleCounter.increment();
        doubleCounter.increment();
        console.info(doubleCounter.getCounter());
    });
});
