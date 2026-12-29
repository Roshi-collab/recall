const price = 60;
const quantity = 5;
const amountPaid = 500;
const totalCost = price * quantity;
const change = amountPaid - totalCost;
 console.log(`Total cost: ksh ${totalCost}`);
 console.log(`change: ksh ${change}`);


 // quiz 2

 const hourlyRate = 350;
 const hourlyWorked = 40;
 const deduction = 1500;
 const grossSalary = hourlyRate * hourlyWorked;
 const netSalary = grossSalary - deduction;
 console.log(`net salary: ksh ${netSalary}`);
 console.log(`gross salary: ksh ${grossSalary}`);

 // quiz 3
 const mathematics = 85;
 const english = 75;
 const science= 90;
 const history = 70;
 const totalMarks = mathematics + english + science + history;
 const averageScore = totalMarks /4;
 console.log(`total marks: score ${totalMarks}`);
 console.log(`average score: score ${averageScore}`);
  

// quiz 4 js control flow

if (averageScore >= 80) {
    console.log("grade A");
}  else if (averageScore >= 70){
    console.log("grade B");
}   else if (averageScore >= 60){
    console.log("grade c");
}   else {
    console.log("grade c");
}
    





// quiz 5

let accountBalance = 10000;
const withdrawAmount = 4000;

if(withdrawAmount <= 0){
    console.log("invalid amount");
} else if  (withdrawAmount > accountBalance) {
    console.log("insufficient funds")
}else {
    accountBalance -= withdrawAmount;
    console.log(`remaining balance: ksh ${accountBalance}`);
}



// quiz 6


let milkPackets = 100;
const purchase = 25;
if(purchase <= 0){
    console.log("invalid quantity");
} else if (purchase > milkPackets){
    console.log("insufficient stck")
}else {
    milkPackets -= purchase;
    console.log(`remaining milk packets ${milkPackets}`)
}


// quiz 7



// remainder operator %
const mangoes = 47;
const children = 6;

const mangoesPerChild = Math.floor(mangoes / children);
const remainder = mangoes % children;

console.log(`Mangoes per child: ${mangoesPerChild}`);
console.log(`Remaining mangoes: ${remainder}`);



// area of a square



const sideLength = 12;

const landArea = sideLength ** 2;

console.log(`Area of the land: ${landArea} m²`);
 
// Quiz  9 assignment Operators

let roshiBalance = 200000;
const moneyReceived = 2000;
const moneySent = 1500;
const transactionFee = 50;

roshiBalance += moneyReceived;
roshiBalance -= moneySent;
roshiBalance -= transactionFee;

console.log(`Final balance: KSh ${roshiBalance}`);


// Qiz 10 comparison operators

const savedPassword = "Python123";
const enteredPassword = "Python456";

if (savedPassword === enteredPassword) {
    console.log("Access granted");
} else {
    console.log("Access denied");
}


// Quiz 11 Logical AND


const savedUsername = "Roshi";
const correctPassword = "Python123";
const enteredUsername = "Roshi";
const userPassword = "Python456";

if (savedUsername === enteredUsername && correctPassword === userPassword) {
    console.log("Access granted");
} else {
    console.log("Access denied");
}




// Quiz 12 Logical OR


const customerAge = 22;

if (customerAge < 18 || customerAge >= 60) {
    console.log("Discount granted");
} else {
    console.log("No discount");
}



// Quiz  13 Logical NOT


const isBlocked = false;

if (!isBlocked) {
    console.log("Access granted");
} else {
    console.log("Account blocked");
}


// quiz  14: ATM Withdrawal System


const savedPin = "1234";
const enteredPin = "1234";
let atmBalance = 200000;
const atmWithdrawal = 50000;

if (savedPin === enteredPin) {

    if (atmWithdrawal <= 0) {
        console.log("Invalid amount");
    } else if (atmWithdrawal <= atmBalance) {
        atmBalance -= atmWithdrawal;
        console.log(`Remaining balance: KSh ${atmBalance}`);
    } else {
        console.log("Insufficient funds");
    }

} else {
    console.log("Incorrect PIN");
}


// quiz  15 Ternary Operator

const studentScore = 75;
const passMark = 50;

const result = studentScore >= passMark ? "Pass" : "Fail";

console.log(`Result: ${result}`);




// quiz16 Switch Statements


const dayNumber = 3;

switch (dayNumber) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid day");
}



// quiz  17: Online Shopping System


const customerName = "Roshi";
let shoppingBalance = 50000;
const productPrice = 8000;
const productQuantity = 3;
const discountRate = 0.10;
const accountBlocked = false;

// 2. Calculate total cost

const shoppingTotal = productPrice * productQuantity;

// 3. Check account status

if (!accountBlocked) {

    // 4. Calculate discount

    let discount = 0;

    if (shoppingTotal >= 20000) {
        discount = shoppingTotal * discountRate;
    }

    // 5. Calculate final cost

    const finalCost = shoppingTotal - discount;

    // 6. Check sufficient funds

    if (shoppingBalance >= finalCost) {

        // 7. Deduct final cost

        shoppingBalance -= finalCost;

        // 8. Display purchase details

        console.log("Purchase successful");
        console.log(`Customer: ${customerName}`);
        console.log(`Total cost: KSh ${shoppingTotal}`);
        console.log(`Discount: KSh ${discount}`);
        console.log(`Final cost: KSh ${finalCost}`);
        console.log(`Remaining balance: KSh ${shoppingBalance}`);

    } else {
        console.log("Insufficient funds");
    }

} else {
    console.log("Account blocked");
}
