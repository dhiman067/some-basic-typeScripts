type Employees ={
    name:string
    onDuty:boolean
}
function findOnDutyEmployees(employees:Employees[]):Employees[]{
    let onDutyEmployee = employees.filter(employee => employee.onDuty=== true)
    return onDutyEmployee
}
console.log(findOnDutyEmployees([{name:"Lima",onDuty:true},{name:"Karim",onDuty:false}]));
console.log(findOnDutyEmployees([{name:"Karim",onDuty:false}]));