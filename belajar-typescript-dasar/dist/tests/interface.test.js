describe('Interface', function () {
    it('should support in typescript', function () {
        var seller = {
            id: 1,
            name: "Toko Juan",
            nib: "12334112",
            npwp: "12313123"
        };
        seller.name = "Toko Mychele";
        // seller.npwp = "123123123";
        console.info(seller);
    });
    it('should support function interface', function () {
        var add = function (value1, value2) {
            return value1 + value2;
        };
        expect(add(2, 2)).toBe(4);
    });
    it('should support indexable interface', function () {
        var names = ["Juan", "Axl"];
        console.info(names);
    });
    it('should support indexable interface for non number index', function () {
        var dictionary = {
            name: "Juan",
            address: "Indonesia"
        };
        expect(dictionary["name"]).toBe("Juan");
    });
    it('should support extends interface', function () {
        var employee = {
            id: "1",
            name: "Juan",
            division: "IT"
        };
        console.info(employee);
        var manager = {
            id: "2",
            name: "Axl",
            division: "IT",
            numberOfEmployees: 10
        };
        console.info(manager);
    });
    it('should support fucntion in interface', function () {
        var person = {
            name: "Juan",
            sayHello: function (name) {
                return "Hello ".concat(name, ", my name is ").concat(this.name);
            }
        };
        console.info(person.sayHello("Budi"));
    });
    it('should support intersection types', function () {
        var domain = {
            id: "1",
            name: "Juan"
        };
        console.info(domain);
    });
    it('should support tyoe assertions', function () {
        var person = {
            name: "Oki",
            age: 30
        };
        var person2 = person;
        console.info(person2);
    });
});
export {};
