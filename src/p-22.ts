function calculateWeeklySteps(steps: number[]): number {
    let totalCount = steps.reduce((acc, value) => acc + value, 0)
    return totalCount
}
console.log(calculateWeeklySteps([3000,5200,4100]));
console.log(calculateWeeklySteps([]));
