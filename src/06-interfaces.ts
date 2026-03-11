// interfaces => Contracts a class has to meet.
// In them, we expose publicly what properties or methods a class must be implement
// to be considered as 'contrated'.

export interface Program {
  name: string;
  extension: string;
}

export interface OSDriver {
  name: string;
  version: string;
  extensionsAvaliable: string[]

  boot(): void;
  turnOn(): void;
  turnOff(): void;
  executeProgram(program: Program): boolean;
}

export class Windows implements OSDriver {
  constructor (
    public name: string,
    public version: string,
    public extensionsAvaliable: string[]
  ) {}

  boot(): void {
    console.log(`Booting windows ${this.version} os...`);
  }
  turnOn(): void {
    console.log('Turning on windows version:', this.version);
  }
  turnOff(): void {
    console.log('Turning off...');
  }
  executeProgram(program: Program): boolean {
    if (!this.extensionsAvaliable.includes(program.extension)) {
      console.log('Sorry, windows cannot initialize this program.');
      return false;
    }
    console.log(`Executing program ${program.name}.${program.extension}`);
    return true;
  }
}

export class MacOS implements OSDriver {
  constructor (
    public name: string,
    public version: string,
    public extensionsAvaliable: string[]
  ) {}

  boot(): void {
    console.log(`Booting macos ${this.version} os...`);
  }
  turnOn(): void {
    console.log('Turning on macos version:', this.version);
  }
  turnOff(): void {
    console.log('Turning off...');
  }
  executeProgram(program: Program): boolean {
    if (!this.extensionsAvaliable.includes(program.extension)) {
      console.log('Sorry, macos cannot initialize this program.');
      return false;
    }
    console.log(`Initializing program ${program.name}.${program.extension}`);
    return true;
  }
}

(()=>{
  const windows11 = new Windows('Microsoft Windows 11', '11.0.0', ['exe', 'pdf', 'docx']);
  windows11.boot();
  windows11.turnOff();
  windows11.executeProgram({ name: 'genshin-impact', extension: 'exe' });

  const macos14 = new MacOS('MacOs Home', '10.0.4', ['bsh', 'app', 'dmg']);
  macos14.boot();
  macos14.executeProgram({ name: 'app-store', extension: 'app' });
})();
