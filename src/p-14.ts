interface Tracks {
    title:string
    minutes:number
}


function calculateTotalListeningTime(tracks:Tracks[]):number{
    let totalTime = tracks.reduce((acc,value)=> acc+value.minutes , 0)
    return totalTime
}

console.log(calculateTotalListeningTime([
    { title: "Blinding Lights", minutes: 3 },
    { title: "Levitating", minutes: 4 },
    { title: "Peaches", minutes: 3 }
]
));
console.log(calculateTotalListeningTime([
     { title: "Flowers", minutes: 3 },
    { title: "Anti-Hero", minutes: 4 }

]
));