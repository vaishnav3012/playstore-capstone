
enum Category {
    Electronics = "Electronics",
    Fashion = "Fashion"
}


interface IProduct {
    id: number;
    name: string;
    category: Category;
    price: number;
    stock: number;
}


function LogChange(target: any, propertyKey: string) {
    let value: number;

    const getter = function () {
        return value;
    };

    const setter = function (newVal: number) {
        console.log(`Property ${propertyKey} changed from ${value} to ${newVal}`);
        value = newVal;
    };

    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter
    });
}


class Product implements IProduct {

    id: number;
    name: string;
    category: Category;

    @LogChange
    price: number;

    @LogChange
    stock: number;

    constructor(id: number, name: string, category: Category, price: number, stock: number) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.stock = stock;
    }
}


const inventory: Map<number, Product> = new Map();

inventory.set(1, new Product(1, "Laptop", Category.Electronics, 800, 10));
inventory.set(2, new Product(2, "Phone", Category.Electronics, 500, 20));
inventory.set(3, new Product(3, "Shirt", Category.Fashion, 40, 50));


for (const [id, product] of inventory) {
    console.log(product);
}


inventory.get(1)!.price = 900;
inventory.get(2)!.stock = 15;
