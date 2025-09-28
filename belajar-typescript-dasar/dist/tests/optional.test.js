describe('Optional Parameter', function () {
    it('should support null and undefined', function () {
        function sayHello(name) {
            if (name) {
                console.info("Hello ".concat(name));
            }
            else {
                console.info('Hello');
            }
        }
        sayHello("Juan");
        var name = undefined;
        sayHello(name);
        sayHello(null);
    });
});
export {};
