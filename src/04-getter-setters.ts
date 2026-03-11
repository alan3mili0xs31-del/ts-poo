export class User {
  private _isBlocked: boolean = false;
  // TS allows to use this shortcut for defining properties
  // in the class's constructor. But specifing level accessibility
  // is requeried even on public ones.
  constructor (
    private _username: string,
    private _password: string
  ) {}

  // Getter clause allows us manly to access non-public properties.
  // Inside the class, getters are define as methods.
  // Outside the class, getters are called as read-only properties.
  get username() {
    if (!this.isBlocked)
      return this._username;
    return 'Prohibited data.'
  }

  blockUser(): void {
    this._isBlocked = true;
  }

  unblockUser(): void {
    this._isBlocked = false;
  }

  get isBlocked(): boolean {
    return this._isBlocked;
  }

  // Setter clause allow us mainly to modify private properties.
  // It must not have any return notation, it doesn't return anything.
  // It is defined as a function inside the class. However, it behaves as a property outside.
  set password(newPw: string) {
    if (this.isBlocked)
      throw new Error('Fobidden action.');
    this._password = newPw;
  }
}


try {
  const user1 = new User('Alan', 'password123');
  console.log(user1.username);
  user1.blockUser();
  console.log(user1.username);
  user1.unblockUser();
  user1.password = '22323';
}
catch (error) {
  console.log(error);
}

