let names = [];
let number = Number(prompt("Enter the amount of participants."));
for (let i = 0; i < number; i++) {
    let input = prompt("Enter name " + (i + 1) + ".");
    names.push(input);
}
names.sort();
let ol = document.createElement("ol");
for (let i = 0; i < names.length; i++) {
    let li = document.createElement("li");
    li.textContent = names[i];
    ol.appendChild(li);
}
document.body.appendChild(ol);