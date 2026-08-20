"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getPlayerStats(player) {
    let arrOfScores = player.scores;
    let totalScores = arrOfScores.reduce((acc, value) => acc + value, 0);
    let avgScore = totalScores / arrOfScores.length;
    if (avgScore > 80) {
        return { name: player.name, average: avgScore, rank: "MVP" };
    }
    else {
        return { name: player.name, average: avgScore, rank: "Rookie" };
    }
}
console.log(getPlayerStats({
    name: "Nova",
    scores: [90, 85, 95, 80]
}));
console.log(getPlayerStats({
    name: "Zex",
    scores: [60, 55, 70, 50]
}));
//# sourceMappingURL=p-15.js.map