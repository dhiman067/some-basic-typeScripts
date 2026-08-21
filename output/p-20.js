"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calculateRentalFee(vehicle, minutes) {
    if (minutes < 0) {
        throw new Error("Minutes cannot be negative");
    }
    if (vehicle === "scooter") {
        return 10 + (minutes * 2);
    }
    else if (vehicle === "ebike") {
        return 15 + (minutes * 3);
    }
    else {
        return 25 + (minutes * 5);
    }
}
console.log(calculateRentalFee("scooter", 20));
console.log(calculateRentalFee("ebike", 20));
// console.log(calculateRentalFee("moped",-20));
console.log(calculateRentalFee("moped", 0));
//# sourceMappingURL=p-20.js.map