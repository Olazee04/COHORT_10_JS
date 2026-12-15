//error handling is a way to handle errors that may occur in your code. It allows you to catch errors and handle them gracefully, rather than letting your program crash.
// types of errors in JavaScript:
//1. Syntax errors: These occur when there is a mistake in the syntax of your code. For example, forgetting to close a parenthesis or using a reserved keyword as a variable name.
//2. Runtime errors: These occur when your code is running and encounters an unexpected condition. For example, trying to access a property of an undefined object or calling a function that doesn't exist.
//3. Logical errors: These occur when your code runs without any syntax or runtime errors, but produces unexpected results. For example, using the wrong operator in a calculation or using the wrong variable in a function.
//4. Reference errors: These occur when you try to access a variable that hasn't been declared or is out of scope. For example, trying to access a variable that is defined inside a function from outside the function.
//5. Type errors: These occur when you try to perform an operation on a value of the wrong type. For example, trying to call a method on a string that is only available for arrays.

//try-catch: is a way to handle errors in JavaScript. It allows you to try a block of code and catch any errors that may occur. The catch block will only run if an error occurs in the try block. If no error occurs, the catch block will be skipped.
//try is used to test a block of code for errors. The code inside the try block is executed, and if an error occurs, the catch block is executed. The catch block can be used to handle the error and provide feedback to the user or log the error for debugging purposes.
//catch is used to handle the error that occurs in the try block. The catch block can be used to log the error, display an error message to the user, or take any other action that is appropriate for the situation. The catch block can also access the error object, which contains information about the error that occurred.

try {
    //code that might fail goes here
    let result = 10 / 0; //this will not throw an error, but will return Infinity
    console.log(result);
    undefinedFunction(); //this will throw a ReferenceError
    console.log("This line will not run.");
}
catch (error) {
    //This runs ONLY if something goes wrong in the try block
    console.log("An error occurred: " + error.message);
    console.log("Error name is : " + error.name);
    console.log("Error stack trace : " + error.stack);
}finally {
    console.log("Loading complete. Closing connection.");
}

console.log("The program continues here.");

//Custom errors: You can create your own custom error types in JavaScript by extending the built-in Error class. This allows you to create more specific error types that can be used to handle different types of errors in your code. For example, you could create a custom error type for validation errors or database errors.
function registerStudent(name, age){
try {
    if(!name || name.trim() === ""){
        throw new Error("Name cannot be empty");
    }
    if(age < 16 || age > 60){
        throw new Error("Age must be between 16 and 60. Got: " + age);
    }
    console.log("Student registered: " + name + ", Age: " + age);
} catch (error) {
    console.log("Registration failed: " + error.message);
}
}
registerStudent("John", 22); //student registered successfully
registerStudent("", 20); //registration failed: name is required
registerStudent("Jane", 10 ); //registration failed: age is out of bounds
registerStudent("Bob", 70 ); //registration failed: age is out of bounds