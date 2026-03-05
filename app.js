let name = prompt("Как вас зовут?");
let age = prompt("Сколько вам лет?");
let rost = prompt("Какой ваш рост в см?");

alert("Привет, " + name + "!");

age = Number(age);
rost = Number(rost);

if (age >= 1 && age <= 17) {
    alert(name + ", вам рано! Возраст от 1 до 17");
}
else if (age >= 18 && age <= 39) {
    alert(name + ", по возрасту подходит!");
}
else if (age >= 40 && age <= 70) {
    alert(name + ", осторожно! Вам может быть плохо (40-70 лет)");
}
else {
    alert(name + ", возраст не подходит!");
}

if (rost >= 100 && rost <= 170) {
    alert(name + ", рост не подходит (100-170 см)");
}
else if (rost >= 170 && rost <= 199) {
    alert(name + ", рост подходит!");
}
else {
    alert(name + ", рост не подходит!");
}

if (age >= 18 && age <= 39 && rost >= 170 && rost <= 199) {
    alert("Поздравляем, " + name + "! Вы можете пройти на аттракцион!");
}
else {
    alert("Извините, " + name + ", вы не можете пройти на аттракцион.");
}
