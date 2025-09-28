describe('If Statement', function () {
    it('should support in typescrypt', function () {
        var examValue = 90;
        if (examValue > 80) {
            console.info("Good");
        }
        else if (examValue > 60) {
            console.info("Not Bad");
        }
        else {
            console.info("Try Again");
        }
    });
    it('should supoort ternary operator', function () {
        var value = 80;
        var say = value >= 75 ? "Congrats" : "Try Again";
        console.info(say);
    });
    it('should support switch statement', function () {
        function sayHello(name) {
            switch (name) {
                case "Eka":
                    return "Hi Eka";
                case "Budi":
                    return "Hi Budi";
                default:
                    return "Hi";
            }
        }
        console.info(sayHello("Eka"));
        console.info(sayHello("Jaya"));
    });
});
export {};
