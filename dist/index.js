var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function Frozen(constructor) {
    Object.freeze(constructor.prototype);
    console.log(`[Frozen] Applied to: ${constructor.name}`);
    return constructor;
}
let UserA = class UserA {
    name;
    constructor(name) {
        this.name = name;
    }
    hello() {
        return `Hello ${this.name}`;
    }
};
UserA = __decorate([
    Frozen
], UserA);
function Min(minValue) {
    return function (target, propertyKey, descriptor) {
        const originalSetter = descriptor.set;
        descriptor.set = function (value) {
            if (value < minValue) {
                throw new Error(`"${propertyKey}" must be at least ${minValue}, but the current value is ${value}.`);
            }
            if (originalSetter) {
                originalSetter.call(this, value);
            }
        };
    };
}
class Product {
    _price = 0;
    get price() {
        return this._price;
    }
    set price(v) {
        this._price = v;
    }
}
__decorate([
    Min(1000)
], Product.prototype, "price", null);
function main() {
    const usera = new UserA("Tommy");
    console.log(usera.hello());
    try {
        UserA.prototype.hello = function () {
            return "Bye";
        };
    }
    catch (err) {
        console.error("Cannot modify prototype:", err.message);
    }
    console.log(usera.hello());
    const p = new Product();
    p.price = 2000;
    console.log("price =", p.price);
    try {
        p.price = 500;
    }
    catch (err) {
        console.error("ValidationError!:", err.message);
    }
}
main();
export {};
