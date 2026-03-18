"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var Category;
(function (Category) {
    Category["Electronics"] = "Electronics";
    Category["Fashion"] = "Fashion";
})(Category || (Category = {}));
function LogChange(target, propertyKey) {
    let value;
    const getter = function () {
        return value;
    };
    const setter = function (newVal) {
        console.log(`Property ${propertyKey} changed from ${value} to ${newVal}`);
        value = newVal;
    };
    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter
    });
}
class Product {
    constructor(id, name, category, price, stock) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.stock = stock;
    }
}
__decorate([
    LogChange
], Product.prototype, "price", void 0);
__decorate([
    LogChange
], Product.prototype, "stock", void 0);
const inventory = new Map();
inventory.set(1, new Product(1, "Laptop", Category.Electronics, 800, 10));
inventory.set(2, new Product(2, "Phone", Category.Electronics, 500, 20));
inventory.set(3, new Product(3, "Shirt", Category.Fashion, 40, 50));
for (const [id, product] of inventory) {
    console.log(product);
}
inventory.get(1).price = 900;
inventory.get(2).stock = 15;
