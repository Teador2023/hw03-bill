
// bill.js - split the bill between friends

// Original values
const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text into a number
const bill = Number(billText);

// Calculate the leftover amount
const leftover = bill % friends;

// Calculate each friend's share
const share = (bill - leftover) / friends;

// Check if the number of friends is even
const isEven = friends % 2 === 0;

// Check if there is enough money in the wallet
const canPay = wallet >= share && bill > 0;

// Convert invalid text into a number
const invalidNumber = Number("ten");

// Print the results
console.log("===== RESTAURANT BILL =====");
console.log("Total bill:", bill);
console.log("Number of friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover amount:", leftover);
console.log("Are friends even in number?", isEven);
console.log("Can wallet cover one share?", canPay);
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" is not a valid numeric string.
