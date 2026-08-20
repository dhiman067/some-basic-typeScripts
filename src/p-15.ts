type Player = {
    name:string
    scores:number[]
}
type ReturnObj ={
    name:string
    average:number
    rank:"MVP"|"Rookie"
}

function getPlayerStats(player:Player):ReturnObj{
    let arrOfScores = player.scores
    let totalScores = arrOfScores.reduce((acc,value)=> acc+value , 0)
    let avgScore = totalScores/arrOfScores.length
    if(avgScore>80){
        return{name:player.name, average:avgScore, rank:"MVP" }
    }
    else{
        return{name:player.name, average:avgScore, rank:"Rookie" }
    }
}

console.log(getPlayerStats({
    name: "Nova",
    scores: [90, 85, 95, 80]
}
));
console.log(getPlayerStats({
   name: "Zex",
    scores: [60, 55, 70, 50]

}
));