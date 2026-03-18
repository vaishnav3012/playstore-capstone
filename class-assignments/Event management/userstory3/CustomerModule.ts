// ENUM
enum MembershipType {
    Regular = "Regular",
    Premium = "Premium",
    VIP = "VIP"
}

// TUPLE
type ContactInfo = [string, number]; // [email, phone]

// INTERFACE
interface ICustomer {
    id: number;
    name: string;
    membership: MembershipType;
    contact: ContactInfo;
}

// DECORATOR
function LogCreation(constructor: Function) {
    console.log("Customer class initialized...");
}

// BASE CLASS
class Person {
    constructor(public id: number, public name: string) {}
}

// IMPLEMENTING INTERFACE + INHERITANCE
@LogCreation
class Customer extends Person implements ICustomer {

    membership: MembershipType;
    contact: ContactInfo;

    constructor(
        id: number,
        name: string,
        membership: MembershipType,
        contact: ContactInfo
    ) {
        super(id, name);
        this.membership = membership;
        this.contact = contact;
    }

    getCustomerDetails(): string {
        return `
        ID: ${this.id}
        Name: ${this.name}
        Membership: ${this.membership}
        Email: ${this.contact[0]}
        Phone: ${this.contact[1]}
        `;
    }
}

// ITERATOR EXAMPLE
class CustomerManager {
    private customers: Customer[] = [];

    addCustomer(customer: Customer): void {
        this.customers.push(customer);
    }

    *getAllCustomers() {
        for (const customer of this.customers) {
            yield customer;
        }
    }
}

// TESTING MODULE
const manager = new CustomerManager();

const customer1 = new Customer(
    1,
    "Vaishnav",
    MembershipType.Premium,
    ["vaishnav@email.com", 9876543210]
);

const customer2 = new Customer(
    2,
    "Rahul",
    MembershipType.Regular,
    ["rahul@email.com", 9123456780]
);

manager.addCustomer(customer1);
manager.addCustomer(customer2);

// Iterating customers
for (const customer of manager.getAllCustomers()) {
    console.log(customer.getCustomerDetails());
}
