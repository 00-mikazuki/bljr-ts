describe('Onject', function () {
    it('should support in typecript', function () {
        var person = {
            id: "1",
            name: "juan"
        };
        console.info(person);
        person.id = "3";
        console.info(person);
    });
});
export {};
