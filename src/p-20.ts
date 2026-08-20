type Vehicle = "scooter"|"ebike"|"moped"
type NonNegative<N extends number> = `${N}` extends `-${string}` ? never : N
 
function calculateRentalFee<Minutes extends number>(vehicle:Vehicle,minutes:Minutes & NonNegative<Minutes>):number{
    if(minutes < 0){
        throw new Error("Minutes cannot be negative")
    }
    if(vehicle === "scooter"){
        return 10+(minutes*2)
    }
    else if(vehicle === "ebike"){
        return 15+(minutes*3)
    }
    else{
        return 25+(minutes*5)
    }
}
console.log(calculateRentalFee("scooter",20));
console.log(calculateRentalFee("ebike",20));
// console.log(calculateRentalFee("moped",-20));
console.log(calculateRentalFee("moped",0));