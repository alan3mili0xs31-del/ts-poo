// What is singleton? It is architectonic pattern.
// Classes that provide some kind of service (non-entity classes)
// must be intanced only once, a reuse that same instance when needed.
export class ReportService {

  constructor(
    private _data: string
  ) {}

  generateReport(): string {
    return this._data.toUpperCase();
  }
}

export class ReportServiceUsingSingleton {
  private static _instance: ReportServiceUsingSingleton;

  private constructor(
    private _data: string
  ) {}

  generateReport(): string {
    return this._data.toUpperCase();
  }

  /**
   * Creates a report instance if not created yet, otherwise returns the one already created.
   * @param data Info to be reported.
   * @returns Data reported.
   */
  static create(data: string): ReportServiceUsingSingleton {
    if (ReportServiceUsingSingleton._instance === undefined)
      ReportServiceUsingSingleton._instance = new ReportServiceUsingSingleton(data);
    return ReportServiceUsingSingleton._instance;
  }
}

(()=>{
  /*
  // When not using singleton pattern, there migth be different instance of this service.
  // That means, much more memory consumed.
  const reportService1 = new ReportService('Hello TypeScript!');
  console.log('Report 1 generated:', reportService1.generateReport());

  const reportService2 = new ReportService('Hello mom I am famous!');
  console.log('Report 2 generated:', reportService2.generateReport());
  */

  // const myReportService = ReportServiceUsingSingleton.create('Hello singleton!');
  // console.log('Final report:', myReportService.generateReport());

  const myReportService2 = ReportServiceUsingSingleton.create('Trying to test singleton!');
  console.log('Final report:', myReportService2.generateReport());

  const myReportService3 = ReportServiceUsingSingleton.create('Hello world!');
  console.log('Final report:', myReportService3.generateReport());
})();
