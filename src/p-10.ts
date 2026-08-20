const color  = ["red","green","blue"] as const
// color.push("yellow","violet")
type Colors = typeof color
type ElementType = Colors[number]
type Color = ElementType
let shirtColor :ElementType = "green"


// let user ={
//     name:"jony",
//     role:"Admin"

// }as const
// user.name = "rony"


// let student = {
//     name:"rafi",
//     role:12
// }
// student.section="a"
// console.log(student);

// let arr = [89,95]
// let high = Math.max(...arr)
// console.log(high);


let rafi = {
    name: "Rafi",
    roll: 27,
    batch: "B14",
    marks: 78,
    present: true
}
let sadia = {
    name: "Sadia",
    roll: 31,
    batch: "B14",
    marks: 91,
    present: true
}
let students = [rafi,sadia]
console.log(students);

// function topper(list) {
//   let highestMarks = -Infinity
//   let topperName = ""

//   for (let student of list) {
//     if (student.marks > highestMarks) {
//       highestMarks = student.marks
//       topperName = student.name
//     }
//   }

//   return topperName
// }
// console.log(topper(students))