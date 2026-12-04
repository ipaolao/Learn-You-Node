// My first IO #3 
// Goal: create a program that reads a file synchronously and prints the number of new lines 

// Load the module to read the file system
const fs = require('fs'); 
//pass utf8 to return contents as string
const contents = fs.readFileSync(process.argv[2], 'utf8'); 
const lines = contents.split('\n').length - 1
console.log(lines)