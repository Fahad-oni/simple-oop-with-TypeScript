// access modifire: public,private,protected
class BkashAcc {
  public phone: string;
  private accBal: number;
  private pin: number;
  protected history: any = [];

  constructor(phone: string, accBal: number, pin: number) {
    this.phone = phone;
    this.accBal = accBal;
    this.pin = pin;
  }

  getBal(pin:number) {
    if (this.pin === pin) {
      return this.accBal;
    }
    return `PIN is wrong..!`
  }
}

// instantiate

const user1 = new BkashAcc('01783724936', 5000, 453);
user1.phone = '0'
// user1.pin = 0;


console.log(user1.getBal(453));
