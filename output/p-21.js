"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function formaTicketConfirmation(ticket) {
    return `${ticket.name}'s ticket for ${ticket.movie} is confirmed at ${ticket.time}.`;
}
console.log(formaTicketConfirmation({ name: "Nabila", movie: "Interstellar", time: "9:15 PM" }));
//# sourceMappingURL=p-21.js.map