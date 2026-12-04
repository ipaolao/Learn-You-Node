// My first async IO #4
// Goal: create a program that reads a file asynchronously and prints the number of new lines

const fs = require('fs');

// After reading the file, it counts its newline characters in a callback
fs.readFile(process.argv[2], 'utf8', function callback(err, contents) {
  if (err) throw err;

  const lines = contents.split('\n').length - 1;
  console.log(lines);
});