let names = [];
for (let i = 0; i < 6; i++) {
    let input = prompt("Enter dog name " + (i + 1) + ":");
    names.push(input);
}
names.sort((a, b) => b.localeCompare(a));

let ul = document.createElement("ul");

for (let name of names) {
    let li = document.createElement("li");
    li.textContent = name;
    ul.appendChild(li);
}

document.getElementById("result").appendChild(ul);