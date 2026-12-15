let students = ["Ada", "Bayo", "Chisom", "DavidJack", "Emeka"];

console.log(students[0]); //Ada
console.log(students[2]); //Chisom
console.log(students[3]); //DavidJack
console.log(students[4]); //Emeka

//lenght: how many items in the array
console.log(students.length); //5

//last item using length
console.log(students[students.length - 1]); //Emeka
console.log(students[4]); //Emeka

//array methods
//methods are built-in functions that are use to manipulate data in an array (datatypes)
//push: add an item to the end of the array
students.push("Femi");
console.log(students);

//pop: remove the last item from the array
students.pop();
console.log(students);

//shift: remove the first item from the array
students.shift();

//unshift: add an item to the beginning of the array
students.unshift("Aisha");



//higher order array methods
//foreach
let fruits = ["apple", "banana", "mango", "orange"]

//print each fruit
fruits.forEach(function(fruit){
    console.log("i love " + fruit)
})

fruits.forEach((fruit) => {
    console.log("i like " + fruit)
})

let arrOfNums = [10, 20, 30, 40, 50]
//print each number
arrOfNums.forEach(function(num){
    console.log(num)
})

arrOfNums.forEach((num) => {    
    console.log(num * 2)
})

let prices = [100, 200, 300, 400, 500]
//add VAT of 10% to each price
let pricesWithVAT = prices.map(function(price){
    return price + (price * 0.1)
});

console.log (prices);
console.log (pricesWithVAT);

//map: create a new array from an existing array
let doubleNums = arrOfNums.map(function(num){
    return num * 2;
});
console.log(doubleNums);

let pricesList = [500, 1200, 800, 3000];
//add VAT of 10% to each price
let pricesWithVAT2 = pricesList.map(function(price){
    return price + (price * 0.1)
});
console.log(pricesList);
console.log(pricesWithVAT2);

//filter: create a new array with items that pass a test
const studentScores = [22, 60, 70, 80, 90, 45, 78, 88, 95, 55, 65, 75, 85, 95, 100];
//filter out the scores that are greater than or equal to 70
const passingScores = studentScores.filter(function(score){
    return score >= 70;
});
console.log(passingScores);

const failingScores = studentScores.filter((score) => score < 70);
console.log(failingScores);

//find: return the first item that passes a test
//find first student who scoed above 70
let topStudent = studentScores.find(score => score > 70);
console.log(topStudent);

//findIndex: return the index of the first item that passes a test
let topStudentIndex = studentScores.findIndex(score => score > 70);
console.log(topStudentIndex);

//classwork
const myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
//1. Display the first and last numbers
console.log(myNumbers[0]); //10
console.log(myNumbers[myNumbers.length - 1]); //50

//2. Add 55 to the end of the array
myNumbers.push(55);
console.log(myNumbers); 

//3. Remove the first number from the array
myNumbers.shift();
console.log(myNumbers);

//4. Add 5 to the beginning of the array
myNumbers.unshift(5);
console.log(myNumbers);

//5. use forEach to print each number multiplied by 3
myNumbers.forEach(num => console.log(num * 3));

//6. use map to create a new array with each number multiplied by 2
const multipliedByTwo = myNumbers.map(num => num * 2);
console.log(multipliedByTwo);

//7. use filter() to create a new array with numbers greater than 25
const greaterThan25 = myNumbers.filter(num => num > 25);
console.log(greaterThan25);

//8. use find() to return the first number that is greater than 30
const firstGreaterThan30 = myNumbers.find(num => num > 30);
console.log(firstGreaterThan30);        

//9. use findIndex() to return the index of the first number that is greater than 30
const firstGreaterThan30Index = myNumbers.findIndex(num => num > 30);
console.log(firstGreaterThan30Index);

//10. Display the final array and its length
console.log(myNumbers);
console.log(myNumbers.length);