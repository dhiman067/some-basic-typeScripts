type Items = {
    name: string
    price: number
}
function calculateOrderTotal(items: Items[]): number {
    let total = items.reduce((acc, value) => value.price + acc, 0)
    return total
}
console.log(calculateOrderTotal([{name:"Burger",price:250},{name:"Fries",price:90},{name:"Soda",price:60}]));
console.log(calculateOrderTotal([]));