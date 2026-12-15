/* for (let i = 1; i <= 5; i++) {
    console.log("count: " + i);
}  

for (let x = 0; x <= 12; x++) {
    console.log(x);
}  

for (let y = 0; y <= 20; y++) {
    console.log(`2 times ${y} is ${2 * y}`);
}  


let arrayOfNames = ["Esther", "John", "Mary", "Peter", "Paul"];
console.log(arrayOfNames[0]);
console.log(arrayOfNames[1]);  
console.log(arrayOfNames[2]);
console.log(arrayOfNames[3]);
console.log(arrayOfNames[4]);
console.log(arrayOfNames.length);
console.log(arrayOfNames)

for (let names = 0; names <= arrayOfNames.length; names++) {
    console.log(arrayOfNames[names]);
} */

let arrayOfItems = ["Rice", "Beans", "Garri", "yam"];
for (let items = 0; items < arrayOfItems.length; items++) {
    console.log(`I need ${arrayOfItems[items]}`);
}


//WHILE LOOP
let attempts = 0;
while (attempts < 3) {
    console.log("Attempt number: " + (attempts + 1));
    attempts++;
}

let num = 1;
while (num <= 5) {
    console.log(num);
    num++;
}

let number = 10;
while (number >= 0) {
    console.log(number);
    number--;
}


let count = 1;
while (count <= 12) {
    console.log(`5 times ${count} is ${5 * count}`);
    count++;
}


let students = ["Josh", "Adebimpe", "Mary", "Titi", "Dominion", "Clinton", "Esther", "John", "Paul", "Peter"];
let i = 0;
while (i < students.length) {
    console.log(students[i]);
    i++;
}