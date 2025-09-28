import { CustomerType } from "../src/enum";
describe('Enum', function () {
    it('should support in typescrpt', function () {
        var customer = {
            id: 1,
            name: "Juan",
            type: CustomerType.GOLD
        };
        console.info(customer);
    });
});
