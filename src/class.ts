class Student {
  name: string;
  age: number;
  email: string;
  marks: number;

  constructor(name: string, age: number, email: string, marks: number) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.marks = marks;
  }
}


// instantiate
const fahad = new Student('Fahad ONi', 19, 'mail.fahadoni@gmail.com', 100);

console.log(fahad);
