const {add, subtract} = require('./modules.js'); // Importing named exports from modules.js

const times = require('./modules.js').default; // Importing the default export from modules.js

console.log(add(5, 3)); // Using the add function
console.log(subtract(10, 4)); // Using the subtract function
console.log(times(6, 7)); // Using the multiply function