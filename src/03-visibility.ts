// In a class, properties and methods can accessibility levels.
// public => Can be accessed and modified from anywhere.
// private => Can be accessed and modified just inside the class.
// protected => Can be accessed and modified inside the class and inherit classes.
// readonly for properties =>
//  Properties's values cannot be assigned after its initialization.

export class Pet {
  // Accessibility level is public by default when not specified.
  name: string;
  protected birthDate: Date;
  private createdAt: string;

  constructor(name: string, birthDate: Date) {
    this.name = name;
    this.birthDate = birthDate;
    this.createdAt = new Date().toString();
  }

  sayMyName() {
    return `Hello! I'm ${this.name}, nice to meet you.`;
  }

  sayMyAge() {
    const age = this.calculateMyAge();
    return `I'm ${age} years old! Very young, isn't it?`;
  }

  sayMyCreationDate() {
    return `I was created at <${this.createdAt}>.`;
  }

  protected calculateMyAge(){
    return  new Date().getFullYear() - this.birthDate.getFullYear();
  }
}

const PET1 = new Pet('Papacito', new Date(2018, 5, 12));
console.log('Greeting', PET1.sayMyName());
console.log('How old I am', PET1.sayMyAge());

PET1.name = 'Scooby';
console.log('New name', PET1.sayMyName());

console.log(PET1.sayMyCreationDate());


// Notice how in the extended class, we don't have access to 'createdAt'
// since It is private accessibility level.
export class Cat extends Pet {
  breed: string;

  constructor(name: string, birthDate: Date, breed: string) {
    // super method allows to reuse the base class's constructor.
    super(name, birthDate);
    this.breed = breed;
  }

  sayMeow() {
    return `Meow, my name is ${this.name} and I'm ${this.calculateMyAge()} years old!`;
  }
}

const myCat1 = new Cat('Gata gorda', new Date(2022, 1, 2), 'Siames');
console.log('Info:', myCat1.sayMeow());
