describe('Function', function () {
    it('should support in typescript', function () {
        function sayHello(name) {
            return "Hello ".concat(name);
        }
        expect(sayHello("Ake")).toBe("Hello Ake");
        function printHello(name) {
            console.info("Hello ".concat(name));
        }
        printHello("Ake");
    });
    it('should support default value', function () {
        function sayHello(name) {
            if (name === void 0) { name = "Guest"; }
            return "Hello ".concat(name);
        }
        expect(sayHello()).toBe("Hello Guest");
        expect(sayHello("Roni")).toBe("Hello Roni");
    });
    it('should support rest parameter', function () {
        function sum() {
            var values = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                values[_i] = arguments[_i];
            }
            var total = 0;
            for (var _a = 0, values_1 = values; _a < values_1.length; _a++) {
                var value = values_1[_a];
                total += value;
            }
            return total;
        }
        expect(sum(1, 2, 3, 4, 5)).toBe(15);
    });
    it('should support optional parameter', function () {
        function sayHello(firstName, lastName) {
            if (lastName)
                return "Hello ".concat(firstName, " ").concat(lastName);
            return "Hello ".concat(firstName);
        }
        expect(sayHello("Yono")).toBe("Hello Yono");
        expect(sayHello("Yono", "Bakrie")).toBe("Hello Yono Bakrie");
    });
    it('should support function overloading', function () {
        function callMe(value) {
            if (typeof value === "string") {
                return value.toUpperCase();
            }
            else if (typeof value === "number") {
                return value * 10;
            }
        }
        expect(callMe(10)).toBe(100);
        expect(callMe("Juan")).toBe("JUAN");
    });
    it('should support function as parameter', function () {
        function sayHello(name, filter) {
            return "Hello ".concat(filter(name));
        }
        // function toUpper(name: string): string {
        //   return name.toUpperCase();
        // }
        var toUpper = function (name) {
            return name.toUpperCase();
        };
        expect(sayHello("Oke", toUpper)).toBe("Hello OKE");
        expect(sayHello("Oke", function (name) {
            return name.toUpperCase();
        })).toBe("Hello OKE");
    });
});
export {};
