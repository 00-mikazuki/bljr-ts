describe('If Statement', () => {
  it('should support in typescrypt', () => {
    const examValue = 90;
    
    if (examValue > 80) {
      console.info("Good");
    } else if (examValue > 60) {
      console.info("Not Bad");
    } else {
      console.info("Try Again")
    }
  });
  
  it('should supoort ternary operator', () => {
    const value = 80;
    const say = value >= 75 ? "Congrats" : "Try Again";
    console.info(say);
  });

  it('should support switch statement', () => {
    function sayHello(name: string) : string {
      switch(name) {
        case "Eka":
          return "Hi Eka";
        case "Budi":
          return "Hi Budi";
        default:
          return "Hi"
      }
    }

    console.info(sayHello("Eka"));
    console.info(sayHello("Jaya"));
  });
  
  
})