"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function canAccessOfflineMode(tier) {
    if (tier === "free") {
        return false;
    }
    else {
        return true;
    }
}
console.log(canAccessOfflineMode("free"));
console.log(canAccessOfflineMode("pro"));
// console.log(canAccessOfflineMode("student"));
//# sourceMappingURL=p-16.js.map