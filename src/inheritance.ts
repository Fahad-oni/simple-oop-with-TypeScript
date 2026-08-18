// parent/super class

class User {
  private _name: string;
  private _age: number;
  private _id: number;

  constructor(name: string, age: number, id: number) {
    this._name = name;
    this._age = age;
    this._id = id;
  }

  set age(value: number) {
    if (value < 0 || value > 100) {
      throw new Error('Age is not valid.!');
    }
    this._age = value;
  }

  // get age() {
  //   return this._age;
  // }
}

// child class
class Student extends User {
  private _fee: number;

  constructor(name: string, age: number, id: number, fee: number) {
    super(name, age, id);
    this._fee = fee;
  };
}

// child class
class Teacher extends User {
  private _salary: number;

  constructor(name: string, age: number, id: number, salary: number) {
    super(name, age, id);
    this._salary = salary;
  };
}
// instantiate

const stu1 = new Student('Fahad', 19, 1177, 2500);
const teach1 = new Teacher('Tamanna', 19, 1111, 50000);
console.log(stu1);
console.log(teach1);

