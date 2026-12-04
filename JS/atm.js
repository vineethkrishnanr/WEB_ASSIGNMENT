let balance = 5000;
const correctPin = 1234;
function checkPin(pin) {
    if (pin == correctPin) {
        return true;
    }
    else {
        return false;
    }
}
let attempt = 0;
let pin;
let isCorrect = false;
do {
    pin = Number(prompt("Enter your ATM PIN: "));
    attempt++;
    if (checkPin(pin)) {
        isCorrect = true;
    }
    else {
        console.log("Wrong PIN");
    }
} while (attempt < 3 && !isCorrect);
if (attempt == 3 && !isCorrect) {
    console.log("Card blocked");
}
else {
    console.log("Welcome");
    function withdraw(amount) {
        if (amount > balance) {
            console.log("Insufficient balance");
        }
        else if (amount % 100 != 0) {
            console.log("Enter amount in multiples of 100");
        }
        else {
            balance -= amount;
            console.log("Withdrawn: " + amount + ", Balance: " + balance);
        }
    }
    let amount;
    while (true) {
        amount = Number(prompt("Enter withdrawal amount (0 to stop): "));
        if (amount == 0) {
            break;
        }
        withdraw(amount);
    }
    console.log("Thank you. Final balance: " + balance);
}
