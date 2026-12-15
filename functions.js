/* //functions without parameters
function add(){
    let a = 10
    let b = 20
    let c = a + b
    console.log(c)
}
add()

//functions with parameters
function add2 (a, b){
    let c = a + b
    console.log(c)
}
add2(80, 40)
add2(100, 200)

function displayName (name){
    console.log(name)
}
displayName("John")
displayName("Jane") */

/**Classwork
 * do the followings:
 * subtractions of two numbers (params)
 * division of two numbers (params)
 * multiplication of two numbers (params)
 * modulo of two numbers (params)
 */
/* console.log("....Subtraction....")
//subtraction
 function add3 (a, b){
    let c = a - b
    console.log(c)
}
add3(80, 40)
add3(300, 200)

console.log("....Division....")
//division
function add4 (a, b){
    let c = a / b
    console.log(c)
}
add4(80, 40)
add4(100, 5)

console.log("....Multiplication....")
//multiplication
function add5 (a, b){
    let c = a * b
    console.log(c)
}
add5(8, 4)
add5(10, 20)

console.log("....Modulo....")
//modulo
function add6 (a, b){
    let c = a % b
    console.log(c)
}
add6(180, 41)
add6(1000, 230) */


function greet(name){{
    return `Hello ${name}, welcome to our site!`

}}

console.log(greet("John"))
console.log(greet("Jane"))
console.log(greet("Bob"))

const greet2 = function(name){
    return "Hi " + name + ", welcome to our site!"
}
console.log(greet("KemiJohn"))
console.log(greet("Esther"))
console.log(greet("Bola "))


function ageCheck(age){
    if (age >= 18){
        return "You be egboonn."
    } else {
        return "You be pikin."
    }}

console.log(ageCheck(25))
console.log(ageCheck(15))
console.log(ageCheck(12))
console.log(ageCheck(45))


//Regular function
function multiply(a, b){
    return a * b
}

//Expression function
const multiply2 = function(a, b){
    return a * b
}

//Arrow function
const multiply3 = (a, b) => {return a * b}   
//arrow functions with one line
const oneLine = (names) => `Hello ${names}, welcome to our site!`
//arrow functions with one parameter
const double = num => num * 2;

console.log(multiply(10, 20))
console.log(multiply2(10, 20))
console.log(multiply3(10, 20))
console.log(oneLine("John"))
console.log(double(5))

const grader = (score) => {
    if (score >= 70){
        return "Grade A"
    } else if (score >= 50){
        return "Grade B"
    } else if (score >= 30){
        return "Grade C"
    } else {
        return "Grade F"
    }   
}
console.log(grader(75))
console.log(grader(2))
console.log(grader(44))
console.log(grader(23))

//global scope
let schoolFees;
const payFees = () => {
    schoolFees = 5000
    return schoolFees
}
console.log(payFees())
console.log("this is the school fees: " + schoolFees)

//local scope
const payFees2 = () => {
    let schoolFees2 = 5000
    return schoolFees2
}
console.log(payFees2())
console.log("this is the school fees: " + schoolFees2) 