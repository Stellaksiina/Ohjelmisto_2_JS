let numbers = [];

while (true) {
    let num = Number(prompt("Enter a number (0 to stop). "))
    if (num === 0) {
    break;
    }
    if (!isNaN(num)) {
        numbers.push(num);
    }
}

numbers.sort((a, b) => b - a);

console.log(numbers);