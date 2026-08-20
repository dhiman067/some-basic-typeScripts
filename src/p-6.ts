// Problem statement: Declare a variable of type unknown holding a string. Use it to assert it as a string and get its length. Repeat using angle-bracket syntax <string>.
// Input: let val: unknown = "Hello TypeScript";
// Output: 16 (length), printed twice — once via as string, once via <string>. 

let val:unknown = "Hello TypeScript"
let val1 = (val as string)
console.log(val1.length);
let val2 = (<string>val).length
console.log(val2);

interface types{
    title:string
    price:number
    inStock?:boolean
}

function products(product:types){
    return product.price
}
let product1 = products({title: "Laptop", price: 55000 })
console.log(product1);

let product2 = products({ title: "Mouse", price: 500, inStock: true })
console.log(product2);
