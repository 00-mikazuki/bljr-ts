describe('Onject', () => {
  it('should support in typecript', () => {
    const person: {id: string, name: string, hobbies?: string[]} = {
      id: "1",
      name: "juan"
    };

    console.info(person);

    person.id = "3";

    console.info(person);
  });
  
});