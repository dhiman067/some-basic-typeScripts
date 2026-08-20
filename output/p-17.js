"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findMenuItemsByTag(menuItems, tag) {
    let menusByTag = menuItems.filter(menu => menu.tag === tag);
    return menusByTag;
}
console.log(findMenuItemsByTag([
    { name: "Veggie Bowl", price: 350, tag: "vegan" },
    { name: "Tofu Wrap", price: 300, tag: "vegan" },
    { name: "Chicken Wings", price: 450, tag: "spicy" },
    { name: "Beef Burger", price: 500, tag: "spicy" }
], "vegan"));
console.log(findMenuItemsByTag([
    { name: "Veggie Bowl", price: 350, tag: "vegan" },
    { name: "Tofu Wrap", price: 300, tag: "vegan" },
    { name: "Chicken Wings", price: 450, tag: "spicy" },
    { name: "Beef Burger", price: 500, tag: "spicy" }
], "Gluten-free"));
//# sourceMappingURL=p-17.js.map