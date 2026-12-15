/*
//if statement
let age = 40;
if (age >= 18) {
    console.log("You are an adult");
}
else {
    console.log("You are a minor");
} 

let score = 40;

if (score >= 70) {
    console.log("GradeA");
}
else if (score >= 60 && score < 70) { //60-69
    console.log("Grade B");
}
else if (score >= 50 && score < 60) { //50-59
    console.log("Grade C");
} 
else {
    console.log("Grade F");
}
*/


let signUpName = "Estherr";
let signUpPassword = "12234567";

if (signUpName === "Esther" && signUpPassword === "12234567") {
    console.log(`Welcome ${signUpName}`);
}else if (signUpName === "Esther" &&signUpPassword !== "12234567") {
    console.log(`Invalid signup password, please check your signup password and try again`);
        
}else if (signUpName !== "Esther" && signUpPassword === "12234567") {
    console.log(`Invalid signup name, please check your signup name and try again`);
}
else {
    console.log("Invalid credentials");
} 

let votersCard = true;
let citizen = false;

if (votersCard && citizen) {    
    console.log("You are eligible to vote");
}else if (!votersCard) {
    console.log("Get a voters card to be eligible to vote");
}else if (!citizen) {
    console.log("Get a citizenship to be eligible to vote");
}else {
    console.log("you are not eligible to vote");
}