"use strict";
//  Create a type alias PaymentMethod = "cash" | "card" | "mobile". Comment why interface can't express this. Create an Order interface using PaymentMethod.
// Input: let method: PaymentMethod = "card";
// Output: Order object like { id: 1, method: "card" }, type-checked successfully. 
Object.defineProperty(exports, "__esModule", { value: true });
let person1 = {
    id: 1,
    method: "card"
};
let person2 = {
    id: 2,
    method: "cash"
};
// Problem statement: Write a generic function getLastElement<T> that returns the last element of an array. Test with number[] and string[].
// Input: [10, 20, 30] and ["a", "b", "c"]
// Output: 30 and "c" 
function getLastElement(arr) {
    return arr[arr.length - 1];
}
let str = getLastElement(["a", "b", "c"]);
console.log(str);
let num = getLastElement([1, 2, 4]);
console.log(num);
//# sourceMappingURL=p-7.js.map