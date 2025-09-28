import type { Employee, Manager } from "../src/employee";
import type { Person } from "../src/person";
import type { Seller } from "../src/seller";

describe('Interface', function () {
  it('should support in typescript', () => {
    const seller: Seller = {
      id: 1,
      name: "Toko Juan",
      nib: "12334112",
      npwp: "12313123"
    };

    seller.name = "Toko Mychele";
    // seller.npwp = "123123123";

    console.info(seller);
  });
  
  it('should support function interface', () => {
    interface AddFunction {
      (value1: number, value2: number): number;
    }

    const add: AddFunction = (value1: number, value2: number): number => {
      return value1 + value2;
    }

    expect(add(2,2)).toBe(4);
  });

  it('should support indexable interface', () => {
    interface StringArray {
      [index: number]: string
    }

    const names: StringArray = ["Juan", "Axl"];

    console.info(names);
  });
  
  it('should support indexable interface for non number index', () => {
    interface StringDictionary {
      [key: string]: string
    }

    const dictionary: StringDictionary = {
      name: "Juan",
      address: "Indonesia"
    }

    expect(dictionary["name"]).toBe("Juan")
  });
  
  it('should support extends interface', () => {
    const employee: Employee = {
      id: "1",
      name: "Juan",
      division: "IT"
    };

    console.info(employee);

    const manager: Manager = {
      id: "2",
      name: "Axl",
      division: "IT",
      numberOfEmployees: 10
    };

    console.info(manager);
  });
  
  it('should support fucntion in interface', () => {
    const person: Person = {
      name: "Juan",
      sayHello: function (name: string): string {
        return `Hello ${name}, my name is ${this.name}`;
      }
    }

    console.info(person.sayHello("Budi"));
  });
  
  it('should support intersection types', () => {
    interface HasName {
      name: string
    }

    interface HasId {
      id: string
    }

    // interface Person extends HasId, HasName {

    // }

    type Domain = HasId & HasName;

    const domain: Domain = {
      id: "1",
      name: "Juan"
    };

    console.info(domain);
  });
  
  it('should support tyoe assertions', () => {
    const person: any = {
      name: "Oki",
      age: 30
    }

    const person2: Person = person as Person;

    console.info(person2);
  });
  
});