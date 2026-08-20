let arr:string[] = ["Amina", "Rahim","Salma","Rafi"]
console.log(arr.length);

let user:{name:string,email?:string} = {name:"Amina",email:"amina@.com"}
console.log(`Name:${user.name}, Email:${user.email || "not provided"}`);