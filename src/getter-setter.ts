class Student {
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

// instantiate

const stu1 = new Student('Oni', 28, 1177);
// stu1._age = 24;

stu1.age = 91;
console.log(stu1);

