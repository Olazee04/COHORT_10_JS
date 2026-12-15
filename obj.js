//object is a collection of key-value pairs
let studentData = {
    name: "John",
    age: 20,
    course: "Frontend Development",
};
console.log(studentData);

//accessing object properties
let student = {
    name: "Ngozi",
    age: 25,
    department: "Computer Science",
    isEnrolled: true 
};
//accessing object properties using dot notation .
console.log(student.name);
console.log(student.age);
console.log(student.department);
console.log(student.isEnrolled);

//accessing object properties using bracket notation [""]
console.log(student["name"]);
console.log(student["age"]);
console.log(student["department"]);
console.log(student["isEnrolled"]);

//naming convention in javascript
//1. camelCase: first word is lowercase, subsequent words are capitalized
//use camelCase for property names (variable names) and function names. for example: firstName, lastName, getUserData, calculateTotalPrice
//2. PascalCase: first letter of each word is capitalized
//use PascalCase for class names. for example: Student, Course, UserProfile 
//3. use UPPERCASE for constants. for example: PI, MAX_VALUE, API_URL
// use lowercase for file names. for example: index.js, app.js, utils.js
//4. Avoid using special characters or spaces in variable names. for example: @, #, $, %, ^, &, *, (, ), -, +, =, {, }, [, ], |, \, :, ;, ", ', <, >, ,, ., ?, /
//  stick to letters, numbers, and underscores. for example: first_name, last_name, user_id, total_price
//5. Be descriptive and meaningful in naming variables and functions. for example: instead of using a variable name like x or y, use a name like firstName or lastName. instead of using a function name like func1 or func2, use a name like calculateTotalPrice or getUserData
//6. snake_case: use underscores to separate words. for example: first_name, last_name, user_id, total_price


let phone = {
    brand: "Samsung",
    model: "Galaxy S22",
    price: 350000,
};

//ADD a new property to the phone object
phone.color = "Black";
console.log(phone.color); // Black

//UPDATE an existing property in the phone object
phone.price = 320000;
console.log(phone.price); // 320000

//DELETE a property from the phone object
delete phone.model;
console.log(phone.model); // undefined

console.log(phone);

//OBJECT DESTRUCTURING: is a shortcut or a way to extract values from an object and assign them to variables in a single statement
let employee = {
    name: "Tunde Balogun",
    role : "Software Engineer",
    salary: 450000,
    city: "Lagos",
    isPermanent: true,
};

//without destructuring(long way)
let name1 = employee.name;
let role1 = employee.role;
let salary1 = employee.salary;
let city1 = employee.city;
let isPermanent1 = employee.isPermanent;
console.log(name1);
console.log(role1);
console.log(salary1);
console.log(city1);
console.log(isPermanent1);

//with destructuring(short way)
const {name, role, salary, city, isPermanent} = employee;
const {name: fullName, role: jobRole, salary: employeeSalary} = employee; //renaming variables while destructuring


console.log(name);
console.log(role);
console.log(salary);
console.log(city);
console.log(isPermanent);