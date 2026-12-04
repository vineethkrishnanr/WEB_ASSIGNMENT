const shop = "my stationery shop";
const item1 = "Pen", price1 = "15";
const item2 = "Notebook", price2 = "120";
const item3 = "Eraser", price3 = "5";
const orderNo = "42";
console.log(shop.toUpperCase());
const separator = "=".repeat(18);
console.log(separator);
const header = "Item".padEnd(12, " ") + "Price".padStart(6, " ");
console.log(header);
const row1 = item1.padEnd(12, " ") + price1.padStart(6, " ");
const row2 = item2.padEnd(12, " ") + price2.padStart(6, " ");
const row3 = item3.padEnd(12, " ") + price3.padStart(6, " ");
console.log(row1);
console.log(row2);
console.log(row3);
console.log(separator);
const formattedOrder = "ORD-" + orderNo.padStart(5, "0");
console.log(`Order No: ${formattedOrder}`);
const words = shop.split(" ");
const titleCaseShop =
    words[0].charAt(0).toUpperCase() + words[0].slice(1) + " " +
    words[1].charAt(0).toUpperCase() + words[1].slice(1) + " " +
    words[2].charAt(0).toUpperCase() + words[2].slice(1);

console.log(`Thank you for shopping at ${titleCaseShop}!`);

// Check the length of one receipt row
console.log("Row length:", row1.length);
