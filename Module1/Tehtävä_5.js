let year = Number(prompt("Enter a year."));
let message;
if (year % 4 ===0) {
    if (year % 100 === 0) {
        if (year % 400 === 0) {
            message = year + " is a leap year.";
        } else {
            message = year + " is not a leap year.";
        }
    } else {
        message = year + " is a leap year.";
    }
} else {
    message = year + " is not a leap year.";
}

document.getElementById("leapyear").textContent = message;
