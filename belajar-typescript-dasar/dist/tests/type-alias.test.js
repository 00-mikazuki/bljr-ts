describe('Type Alias', function () {
    it('should support in typescript', function () {
        var category = {
            id: 1,
            name: "Handphone"
        };
        var product = {
            id: "1",
            name: "Samsung S25",
            price: 10000000,
            category: category
        };
        console.info(category);
        console.info(product);
    });
});
export {};
