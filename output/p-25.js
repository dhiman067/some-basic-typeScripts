"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findOnDutyEmployees(employees) {
    let onDutyEmployee = employees.filter(employee => employee.onDuty === true);
    return onDutyEmployee;
}
console.log(findOnDutyEmployees([{ name: "Lima", onDuty: true }, { name: "Karim", onDuty: false }]));
console.log(findOnDutyEmployees([{ name: "Karim", onDuty: false }]));
//# sourceMappingURL=p-25.js.map