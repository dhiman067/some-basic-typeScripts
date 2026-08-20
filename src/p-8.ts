// Problem statement: Create a generic interface Container<T> with item: T. Create one Container<number> and one Container<string>.
// Input: { item: 100 }, { item: "Books" }
// Output: Container<number> = { item: 100 }, Container<string> = { item: "Books" }


interface Container<T> {
    item: T
}
let obj: Container<string> = {
    item: "books"
}
let obj2: Container<number> = {
    item: 2
}

// enum Colors{
//     Red="Red",
//     Blue="Blue",
//     Green="Green"
// }
// let product1={
//     id:1,
//     color:Colors.Blue
    

// }
