class CoffeeBar {
  ttile: string;
  soldCoffss: any = [];

  constructor(title: string) {
    this.ttile = title;
  }

  buy(item: string, price: number) {
    this.soldCoffss.push({item,price})
  }

  totalSold() {
    const total = this.soldCoffss.reduce((acc:any, item:any) => acc + item.price, 0)
    return total;
  }

}

// instantiate

const shop1 = new CoffeeBar("Oni's CoffeBar");
shop1.buy('Capasino', 200);
shop1.buy('ColdCoffee', 100);

console.log(shop1.totalSold());
