let numbers = [];

while (true) {
    let num = Number(prompt("Enter a number. "));
    if (isNaN(num)) {
        console.log("Invalid number.");
    }
    if (numbers.includes(num)) {
        console.log("That number was already given. ");
        break;
    }
    numbers.push(num)
}

numbers.sort((a, b) => a - b);

console.log(numbers);