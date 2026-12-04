const unitsList = [80, 150, 260, 100, 200];
function calculateBill(units) {
    let bill;
    if (units <= 100) {
        bill = 0;
    }
    else if (units <= 200) {
        bill = (units - 100) * 3;
    }
    else {
        bill = 300 + (units - 200) * 5;
    }
    return bill + 50;
}
let totalCollection = 0;
for (let i = 0; i < unitsList.length; i++) {
    let bill = calculateBill(unitsList[i]);
    console.log("Customer " + (i + 1) + ": " + unitsList[i] + " units, Bill = " + bill);
    totalCollection += bill;
}
console.log("Total collection: " + totalCollection);
let i = 0;
let count = 0;
while (i < unitsList.length) {
    if (calculateBill(unitsList[i]) > 300) {
        count++;
    }
    i++;
}
console.log("Customers with bill above 300: " + count);
let newUnits;
do {
    newUnits = Number(prompt("Enter units used by new customer: "));
} while (isNaN(newUnits) || newUnits < 0);
console.log("New customer bill: " + calculateBill(newUnits));
