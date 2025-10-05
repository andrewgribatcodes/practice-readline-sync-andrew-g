const readline = require('readline-sync');

console.log("\n")
let name = readline.question("What is your name? ");
    console.log("\nHello, " + name + "!");

console.log("\nHere is your first question!\n")

let answerOne = readline.question("What kind of data type is an object? Is it simple or complex? ")
// answer should be complex

console.log("\nGood answer. Here is your second question!\n")

let answerTwo = readline.question("True or false: The string \"false\" is falsy when converted to Boolean. ")
// answer should be "false"

console.log("\nHere is your third question!\n")

let answerThree = readline.questionInt("The fifth item in an array has which index number? ")
// answer should be 4

console.log("\nYou're doing it! Fourth question:\n")

let answerFour = readline.question("The number \"3.14\" is what data type? ")
// answer should be float

console.log("\nYou're on fire! Last one!\n")

let answerFive = readline.question("What kind of brackets do you use when declaring an object? Curly ( {} ) or square ( [] )? ")
// answer should be curly or {}

console.log("\nYour answers were " + answerOne + ", " + answerTwo + ", " + answerThree + ", " + answerFour + ", and " + answerFive)