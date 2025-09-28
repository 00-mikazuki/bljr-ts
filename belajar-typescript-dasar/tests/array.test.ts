describe('Array', function () {
  it('should same with javacript', function () {
    const name: string[] = ["Agus", "Somat", "Dudung"];
    const values: number[] = [1, 2, 3];

    values[1] = 4;

    console.info(name);
    console.info(values);
  });

  it('should support readonly array', function () {
    const hobbies: ReadonlyArray<string> = ["Membaca", "Menulis"];
    
    // hobbies[0] = "Gaming";

    console.info(hobbies);
  });

  it('should support tuple', function () {
    const person : [string, string, number] = ["Juan", "Axl", 20];
    // const person : readonly [string, string, number] = ["Juan", "Axl", 20];

    person[1] = "Budi";

    console.info(person);
  });
});