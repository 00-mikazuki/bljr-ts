describe('generic', () => {

  class GenericData<T> {
    value: T;

    constructor(value: T) {
      this.value = value;
    }

    get(): T {
      return this.value;
    }

    set(value: T) {
      this.value = value;
    }
  }

  it('should support multiple datatype', () => {
    const dataNumber = new GenericData<number>(123);
    // dataNumber.value = "Yono"; // error
    // dataNumber.value = true; // error
    expect(dataNumber.value).toBe(123);

    const dataString = new GenericData<string>("Yono");
    // dataString.value = 123; // error
    // dataString.value = true; // error
    const upper = dataString.value.toUpperCase();
    expect(upper).toBe("YONO");
  });

  function create<T>(value: T): T {
    return value;
  }

  it('should support function generic', () => {
    const result = create<string>("Yono");
    expect(result).toBe("Yono");

    const result2 = create<number>(123);
    expect(result2).toBe(123);
  });

  class Entry<K = string, V = number> {
    constructor(public key: K, public value: V) {}
  }

  class Triple<K, V, T> {
    constructor(public first: K, public second: V, public third: T) {}
  }

  it('should support multiple generic type', () => {
    const entry = new Entry<number, string>(1, "Hello");
    expect(entry.key).toBe(1);
    expect(entry.value).toBe("Hello");

    const triple = new Triple<number, string, boolean>(1, "Hello", true);
    expect(triple.first).toBe(1);
    expect(triple.second).toBe("Hello");
    expect(triple.third).toBe(true);
  });
  
  it('should support optional type', () => {
    const entry = new Entry(1, "Hello"); // otomatis memberikan type pada generic jika digunakan di constructor
    // entry.key = "1" // error
    expect(entry.key).toBe(1);
    expect(entry.value).toBe("Hello");
  });
  
  class SimpleGeneric<T = string> {
    private value?: T;

    setValue(value: T) {
      this.value = value;
    }

    getValue(): T | undefined {
      return this.value;
    }
  }

  it('should create simple generic', () => {
    const simple = new SimpleGeneric();
    simple.setValue("Yono");
    // simple.setValue(100);
    // simple.setValue(true);

    // expect(simple.getValue()?.toUpperCase()).toBe("YONO");
  });
  
  interface Employee {
    id: string;
    name: string;
  }

  interface Manager extends Employee {
    totalEmployee: number;
  }

  interface VP extends Manager {
    totalManager: number;
  }

  class EmployeeData <T extends Employee> { // hanya boleh Employee dan turunannya
    constructor(public employee: T) {}
  }

  it('should support generic constraint', () => {
    const data1 = new EmployeeData<Employee>({
      id: "1",
      name: "Yono"
    });
    const data2 = new EmployeeData<Manager>({
      id: "2",
      name: "Yono",
      totalEmployee: 100
    });

    // const data3 = new EmployeeData<string>("Yono"); // error
    // const data4 = new EmployeeData<number>(1); // error
  });

  it('should support array', () => {
    const array = new Array<string>(); // collections
    array.push("Yono");
    // array.push(123); // error
    array.push("Bakron");

    expect(array[0]).toBe("Yono");
    expect(array[1]).toBe("Bakron");
  });
  
  it('should support set', () => {
    const set = new Set<string>();
    set.add("Yono");
    set.add("Bakri");
    set.add("Yono");

    expect(set.size).toBe(2);
    expect(set.has("Yono")).toBe(true);
  });
  
  it('should support map', () => {
    const map = new Map<string, number>();
    map.set("Yono", 75);
    map.set("Anton", 80);

    expect(map.get("Anton")).toBe(80);
  });
  
  async function fetchData(value: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      setTimeout(() => {
        if (value === "Eko") {
          resolve("Hello " + value);
        } else {
          reject("Not Found");
        }
      }, 1000);
    })
  }

  it('should support promise', async () => {
    const result = await fetchData("Eko");
    expect(result).toBe("Hello Eko");

    try {
      await fetchData("Budi");
    } catch (error) {
      expect(error).toBe("Not Found");
    }
  });
  
  
})