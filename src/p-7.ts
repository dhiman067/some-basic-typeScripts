//  Create a type alias PaymentMethod = "cash" | "card" | "mobile". Comment why interface can't express this. Create an Order interface using PaymentMethod.
// Input: let method: PaymentMethod = "card";
// Output: Order object like { id: 1, method: "card" }, type-checked successfully. 

type PaymentMethod = "cash" | "card" | "mobile"

interface user{
    id:number
    method:PaymentMethod
}

let person1 : user = {
    id:1,
    method:"card"
}
let person2 : user = {
    id:2,
    method:"cash"
}



// Problem statement: Write a generic function getLastElement<T> that returns the last element of an array. Test with number[] and string[].
// Input: [10, 20, 30] and ["a", "b", "c"]
// Output: 30 and "c" 

function getLastElement<T>(arr:T[]){
    return arr[arr.length-1]
}
let str = getLastElement<string>(["a","b","c"])
console.log(str);
let num = getLastElement<number>([1,2,4])
console.log(num);
