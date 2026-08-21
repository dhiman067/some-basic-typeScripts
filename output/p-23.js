"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateOrderTotal(items) {
    let total = items.reduce((acc, value) => value.price + acc, 0);
    return total;
}
console.log(calculateOrderTotal([{ name: "Burger", price: 250 }, { name: "Fries", price: 90 }, { name: "Soda", price: 60 }]));
console.log(calculateOrderTotal([]));
//# sourceMappingURL=p-23.js.map