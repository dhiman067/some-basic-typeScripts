let num: number = 5
num > 0 ? console.log("positive") : console.log("negative");

let user:{name:string, age:number,email:string,skills:string[],active:boolean} = {
    name: "Amina",
    age: 22,
    email: "amina@email.com",
    skills: ["HTML", "CSS", "TypeScript"],
    active: true

}
// for(let skill of user.skills){
//     console.log(`${skill}`);
// }
console.log(
`Name: ${user.name}
Age: ${user.age}
Skills: ${user.skills.join(",")}
Active: ${user.active}
`);