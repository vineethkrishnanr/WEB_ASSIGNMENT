const goal = 15000;
const startBalance = 1000;
let monthly;
do {
    monthly = Number(prompt("Enter your monthly saving amount: "));
} while (isNaN(monthly) || monthly <= 0);
let balance = startBalance;
let months = 0;
while (balance < goal) {
    balance += monthly;
    months++;
    console.log("Month " + months + ": " + balance);
}
console.log("Months taken: " + months);
function monthsToReach(goal, monthly, start) {
    let balance = start;
    let months = 0;
    while (balance < goal) {
        balance += monthly;
        months++;
    }
    return months;
}
function planType(months) {
    if (months <= 4) {
        return "Fast plan";
    }
    else if (months <= 8) {
        return "Balanced plan";
    }
    else {
        return "Slow plan";
    }
}
let savingsList = [1000, 2000, 3000, 4000, 5000];
for (let i = 0; i < savingsList.length; i++) {
    let requiredMonths = monthsToReach(goal, savingsList[i], startBalance);
    let plan = planType(requiredMonths);
    console.log("Monthly saving: " + savingsList[i] +
        ", Months needed: " + requiredMonths +
        ", Plan: " + plan);
}
