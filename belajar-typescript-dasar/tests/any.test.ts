describe('Any', () => {
  it('should support in typescript', () => {
    const person: any = {
      id: 1,
      name: "Juan",
      age: 20
    }

    person.age = 22;
    person.address = "Indonesia";

    console.info(person);
  });
});