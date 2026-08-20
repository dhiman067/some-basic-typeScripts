"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getSignalStatus(strength) {
    if (strength >= 0 && strength <= 20) {
        return `weak`;
    }
    else if (strength >= 21 && strength <= 50) {
        return `Fair`;
    }
    else if (strength >= 51 && strength <= 80) {
        return `Good`;
    }
    else {
        return `Excellent`;
    }
}
console.log(getSignalStatus(10));
console.log(getSignalStatus(35));
console.log(getSignalStatus(65));
console.log(getSignalStatus(95));
console.log(getSignalStatus(20));
console.log(getSignalStatus(21));
//# sourceMappingURL=p-12.js.map