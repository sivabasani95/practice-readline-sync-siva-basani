const readline = require('readline-sync');

// 1. Greet the user
let name = readline.question("What is your name? ");
console.log(`\nWelcome, ${name}! Let's start the quiz.\n`);

// 2. Ask 5 quiz questions

let answer1 = readline.question("1. What keyword is used to declare a constant variable in JavaScript? ");
let answer2 = readline.question("2. What data type is returned by the expression: typeof 'hello'? ");
let answer3 = readline.question("3. True or False: JavaScript is a statically typed language? ");
let answer4 = readline.question("4. What symbol is used for the strict equality operator in JavaScript? ");
let answer5 = readline.question("5. What is 5 + 3 * 2? (Enter a number) ");

// 3. Output the user's answers
console.log("\n--- Your Answers ---");
console.log(`1. You answered: ${answer1}`);
console.log(`2. You answered: ${answer2}`);
console.log(`3. You answered: ${answer3}`);
console.log(`4. You answered: ${answer4}`);
console.log(`5. You answered: ${answer5}`);
