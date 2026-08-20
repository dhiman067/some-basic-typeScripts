"use strict";
// Problem statement: Create a string enum OrderStatus: Placed, Shipped, Delivered, Cancelled. Write a function that prints a readable message for a given status.
// Input: OrderStatus.Shipped
// Output: "Current status: SHIPPED" (or equivalent readable message)
Object.defineProperty(exports, "__esModule", { value: true });
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Placed"] = "PLACED";
    OrderStatus["Shipped"] = "SHIPPED";
    OrderStatus["Delivered"] = "DELIVERED";
    OrderStatus["Cancelled"] = "CANCELLED";
})(OrderStatus || (OrderStatus = {}));
function printOrderStatus(status) {
    console.log(`Current status: ${status}`);
}
// Example usage:
printOrderStatus(OrderStatus.Shipped);
// printOrderStatus("hello"); 
// Output: "Current status: SHIPPED"
//# sourceMappingURL=p-9.js.map