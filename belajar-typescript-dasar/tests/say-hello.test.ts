import { sayHello } from "../src/say-hello";

describe('sayHello', () => {
  it('should return a greeting message', () => {
    expect(sayHello("Dio")).toBe("Hello Dio");
  });
});
