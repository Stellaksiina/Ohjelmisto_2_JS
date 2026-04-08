let num1 = Number(prompt("Enter the first integer."))
let num2 = Number(prompt("Enter the second integer."))
let num3 = Number(prompt("Enter the third integer."))

sum = num1 + num2 + num3
product = num1 * num2 * num3
average = (num1 + num2 + num3)/3

document.getElementById("sum").textContent = "The sum of the numbers is " + sum;
document.getElementById("product").textContent = "The product of the numbers is " + product;
document.getElementById("average").textContent = "The average of the numbers is " + average;