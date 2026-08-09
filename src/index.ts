function Frozen<T extends { new (...args: any[]): {} }>(constructor: T) {
  Object.freeze(constructor.prototype);
  console.log(`[Frozen] Applied to: ${constructor.name}`);
  return constructor;
}

@Frozen
class UserA {
  constructor(public name: string) {}

  hello() {
    return `Hello ${this.name}`;
  }
}

function Min(minValue: number) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalSetter = descriptor.set;
    descriptor.set = function (value: number) {
      if (value < minValue) {
        throw new Error(
          `"${propertyKey}" must be at least ${minValue}, but the current value is ${value}.`
        );
      }
      if (originalSetter) {
        originalSetter.call(this, value);
      }
    };
  };
}

class Product {
  private _price: number = 0;

  get price() {
    return this._price;
  }

  @Min(1000) 
  set price(v: number) {
    this._price = v;
  }
}
function main() {
  const usera = new UserA("Tommy");
  console.log(usera.hello());

  try {
    (UserA.prototype as any).hello = function () {
      return "Bye";
    };
  } catch (err: any) {
    console.error("Cannot modify prototype:", err.message);
  }
  console.log(usera.hello());

  const p = new Product();
  p.price = 2000; 
  console.log("price =", p.price);

  try {
    p.price = 500; 
  } catch (err: any) {
    console.error("ValidationError!:", err.message);
  }
}

main();