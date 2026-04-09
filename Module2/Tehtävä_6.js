function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

let resultList = document.getElementById("results");
let roll;
do {
    roll = rollDice();
    let li = document.createElement("li");
    li.textContent = "Roll: " + roll;
    resultList.appendChild(li);
} while (roll !== 6);
