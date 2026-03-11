// Class clause has been available since ES6.
// Before classess, we could do poo in js by using functions.

// We have already used classes in our code! For instance, Date class.
const littleDate = new Date(2004, 4, 13); // May 13th
// A class is a template to yield objects.
// Each instance might have methods and properties.
littleDate.getDate();
littleDate.getFullYear();

export class Point {
  // In a class, it's no need to declare variables with let or consts.
  // Variables defined inside a class are called 'properties'.
  readonly x: number;
  readonly y: number;

  // Constructor is how we initialize a new instance of the class
  constructor (x: number, y: number) {
    // To reference current instace's  properties, we must use 'this.property'
    this.x = x;
    this.y = y;
  }

  /**
   * Compute the distance between to points.
   * @param point A point object instance.
   * @returns The distance between this point and providen.
   */
  distance (point: Point): number {
    let deltaX = point.x - this.x;
    let deltaY = point.y - this.y;
    return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  }

  // functions defined inside a class are called 'methods'.
  module() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  toString() {
    return `(${this.x}, ${this.y})`;
  }
};

const A = new Point(-1, -1);
const B = new Point(1, 1);

console.log('The distant between A and B is',
  A.distance(B).toFixed(2), 'u');
console.log('The module of point A is', A.module().toFixed(2));
console.log('The date is', littleDate);
console.log(A.toString());
//A.x = 1;
