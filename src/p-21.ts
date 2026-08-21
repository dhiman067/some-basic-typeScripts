type Ticket = {
    name:string
    movie:string
    time:string
}
function formaTicketConfirmation(ticket:Ticket):string{
    return `${ticket.name}'s ticket for ${ticket.movie} is confirmed at ${ticket.time}.`
}
console.log(formaTicketConfirmation({ name: "Nabila", movie: "Interstellar", time: "9:15 PM" }));