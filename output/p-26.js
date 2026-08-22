"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getDistanceSummary(distances) {
    let totalDistance = distances.reduce((acc, value) => acc + value, 0);
    if (distances.length === 0) {
        return { total: totalDistance, average: 0 };
    }
    let avgOfDistance = totalDistance / distances.length;
    return { total: totalDistance, average: avgOfDistance };
}
console.log(getDistanceSummary([4, 6, 5, 9]));
console.log(getDistanceSummary([10, 10]));
console.log(getDistanceSummary([10, 10, 15]));
console.log(getDistanceSummary([]));
//# sourceMappingURL=p-26.js.map