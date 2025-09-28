import { sayHello } from "../src/say-hello";
describe('sayHello', function () {
    it('should return a greeting message', function () {
        expect(sayHello("Dio")).toBe("Hello Dio");
    });
});
