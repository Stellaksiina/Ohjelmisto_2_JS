let name = prompt("What is your name?");
let choice = Math.floor(Math.random() * 4);
if (choice === 0) {
    document.getElementById("Gryffindor").textContent = name + ", you are a Gryffindor.";
}
else if (choice === 1) {
    document.getElementById("Slytherin").textContent = name + ", you are a Slytherin.";
}
else if (choice === 2) {
    document.getElementById("Hufflepuff").textContent = name + ", you are a Hufflepuff.";
}
else if (choice === 3) {
    document.getElementById("Ravenclaw").textContent = name + ", you are a Ravenclaw.";
}

