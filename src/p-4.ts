function isEven(num:number):boolean{
    if(num%2 === 0){
        return true
    }
    else{
        return false
    }
}
console.log(isEven(8));
// console.log(isEven(9));
console.log(isEven(9));

function sumAll(...number:number[]):number {
    let sum = 0
    for (let num of number) {
         sum += num
    }
    return sum

}
console.log(sumAll(1,2,3,4));
console.log(sumAll(1,2,3));
console.log(sumAll(1,2,3,6,7));
console.log(sumAll(1,2,3,10));
console.log(sumAll(1,2,3,10));

