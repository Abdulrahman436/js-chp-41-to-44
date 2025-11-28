
// ans no 8

function kmToMeters(km) {
    return km * 1000;
}

function kmToFeet(km) {
    return km * 3280.84;
}

function kmToInches(km) {
    return km * 39370.1;
}

function kmToCentimeters(km) {
    return km * 100000;
}

let km = +prompt("Enter distance in kilometers:");

console.log("Meters:", kmToMeters(km));
console.log("Feet:", kmToFeet(km));
console.log("Inches:", kmToInches(km));
console.log("Centimeters:", kmToCentimeters(km));

// ans no 9
function overtimePay(hoursWorked) {
    if (hoursWorked > 40) {
        let overtimeHours = hoursWorked - 40;
        return overtimeHours * 12;
    } else {
        return 0;
    }
}

let hours = +prompt("Enter total hours worked:");

console.log("Overtime Pay: Rs.", overtimePay(hours));


// ans no 10

function calculateNotes(amount) {
    let hundredNotes = Math.floor(amount / 100);
    let remaining = amount % 100;

    let fiftyNotes = Math.floor(remaining / 50);
    remaining %= 50;

    let tenNotes = Math.floor(remaining / 10);

    return {
        hundred: hundredNotes,
        fifty: fiftyNotes,
        ten: tenNotes
    };
}

let amount = +prompt("Enter amount to withdraw:");

let notes = calculateNotes(amount);

console.log("Hundred notes:", notes.hundred);
console.log("Fifty notes:", notes.fifty);
console.log("Ten notes:", notes.ten);