type MenuItems ={
    name:string
    price:number
    tag:"vegan"|"spicy"
}

function findMenuItemsByTag(menuItems:MenuItems[], tag:string):MenuItems[]{
    let menusByTag = menuItems.filter(menu => menu.tag === tag)
    return menusByTag
}

console.log(findMenuItemsByTag([
    { name: "Veggie Bowl", price: 350, tag: "vegan" },
    { name: "Tofu Wrap", price: 300, tag: "vegan" },
    { name: "Chicken Wings", price: 450, tag: "spicy" },
    { name: "Beef Burger", price: 500, tag: "spicy" }
],"vegan"));
console.log(findMenuItemsByTag([
    { name: "Veggie Bowl", price: 350, tag: "vegan" },
    { name: "Tofu Wrap", price: 300, tag: "vegan" },
    { name: "Chicken Wings", price: 450, tag: "spicy" },
    { name: "Beef Burger", price: 500, tag: "spicy" }
],"Gluten-free"));