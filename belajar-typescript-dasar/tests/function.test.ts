describe('Function', () => {
  it('should support in typescript', () => {
    function sayHello(name: string): string {
      return `Hello ${name}`;
    }

    expect(sayHello("Ake")).toBe("Hello Ake");

    function printHello(name: string): void {
      console.info(`Hello ${name}`);
    }

    printHello("Ake")
  });
  
  it('should support default value', () => {
    function sayHello(name: string = "Guest"): string {
      return `Hello ${name}`;
    }

    expect(sayHello()).toBe("Hello Guest");
    expect(sayHello("Roni")).toBe("Hello Roni");
  });

  it('should support rest parameter', () => {
    function sum(...values: number[]): number {
      let total = 0;
      for (const value of values) {
        total += value
      }
      return total;
    }

    expect(sum(1,2,3,4,5)).toBe(15);
  });
  
  it('should support optional parameter', () => {
    function sayHello(firstName: string, lastName?: string): string {
      if(lastName) return `Hello ${firstName} ${lastName}`;
      return `Hello ${firstName}`;
    }

    expect(sayHello("Yono")).toBe("Hello Yono");
    expect(sayHello("Yono", "Bakrie")).toBe("Hello Yono Bakrie");
  });
  
  it('should support function overloading', () => {
    function callMe(value: number): number;
    function callMe(value: string): string;
    function callMe(value: any): any {
      if (typeof value === "string") {
        return value.toUpperCase();
      } else if (typeof value === "number") {
        return value * 10;
      }
    }

    expect(callMe(10)).toBe(100);
    expect(callMe("Juan")).toBe("JUAN");
  });
  
  it('should support function as parameter', () => {
    function sayHello(name: string, filter: (name: string) => string) {
      return `Hello ${filter(name)}`
    }

    // function toUpper(name: string): string {
    //   return name.toUpperCase();
    // }

    const toUpper: (name: string) => string = (name: string): string => {
      return name.toUpperCase();
    }

    expect(sayHello("Oke", toUpper)).toBe("Hello OKE");
    expect(sayHello("Oke", function (name: string): string {
      return name.toUpperCase();
    })).toBe("Hello OKE");
  });
  
  
})