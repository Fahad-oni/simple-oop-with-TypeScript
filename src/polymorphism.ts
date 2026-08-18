class Shape {
  area():number {
    return 0;
  }
}

class Circle extends Shape {
  private _radius: number;

  constructor(radius: number) {
    super()
    this._radius = radius;
  }

  area(): number {
    return 3.1416 * this._radius * this._radius;
  }

}
class Rectangle extends Shape {
  private _height: number;
  private _width: number;

  constructor(height: number,width:number) {
    super()
    this._height = height;
    this._width = width;
  }

  area(): number {
    return this._height * this._width;
  }

}

// instantiate

const circle1 = new Circle(4);
console.log(circle1.area());

const rectangle1 = new Rectangle(34, 40);
console.log(rectangle1.area());

