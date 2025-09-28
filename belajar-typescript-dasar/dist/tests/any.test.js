describe('Any', function () {
    it('should support in typescript', function () {
        var person = {
            id: 1,
            name: "Juan",
            age: 20
        };
        person.age = 22;
        person.address = "Indonesia";
        console.info(person);
    });
});
export {};
