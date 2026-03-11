// abstract allows to say TS 'Hey, this is class by which other classes will extended'
export abstract class Animal {
  constructor(
    protected _name: string,
    protected _birthDate: Date
  ) {}

  get name() {
    return this._name;
  }
  get birthDate() {
    return this._birthDate;
  }
  greetings(): string {
    return 'Hello';
  }
}

export class Dog extends Animal {
  constructor(
    name: string,
    birthDate: Date,
    private favoriteTreat: string
  ) {
    super(name, birthDate);
  }
  // @override inherit method
  greetings(): string {
    return `Woof! I'm a dog and my name is ${this._name}.`;
  }
  sayMyFavoriteTreat(): string  {
    return `Have you heard about ${this.favoriteTreat}? The most delicious thing ever of course!`;
  }
}

export type FurColor = 'black' | 'white' | 'gray';

export class Hamster extends Animal {
  constructor (
    name: string,
    birthDate: Date,
    public color: FurColor
  ) {
    super(name, birthDate);
  }
  greetings(): string {
    return `Iii-iii! Many guys know me as ${this._name} and a love my ${this.color} fur.`;
  }
}

export const askAnimalsToGreeting = (...animals: Animal[]): void => {
  animals.forEach(animal => {
    console.log(`${animal.name} says: ${animal.greetings()}`);
  });
};

(()=>{
  // As Animal is an abstract class, it cannot be instancied.
  // const myPet: Pet = new Animal('Scooby', new Date(1999, 2, 3));
  const myDog: Dog = new Dog('Scooby', new Date(1999, 2, 1), 'crockets');
  // myDog.birthDate = new Date();
  console.log('Scooby says:', myDog.greetings());
  console.log('Scooby says:', myDog.sayMyFavoriteTreat());

  const myHamster: Hamster = new Hamster('Sebastian', new Date(2004, 4, 5), 'gray');
  console.log('Sebastian says:', myHamster.greetings());
  console.log(`Sebastian's old fur color:`, myHamster.color);
  myHamster.color = 'white';
  console.log(`Sebastian's new fur color:`, myHamster.color);

  // Testing polimorfism: Inheritance feature which allow us to treat a subclass as its super class.
  const myAnimal: Animal = myDog;
  console.log('A generic animal says:', myAnimal.greetings());

  askAnimalsToGreeting(myHamster, myDog);
})();
