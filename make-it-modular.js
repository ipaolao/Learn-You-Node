// Make it Modular #6 
// Goal: call function and print 

// Load the function from mymodule.js
const mymodule = require('./mymodule');

// Get the directory and extension from the command line
const directory = process.argv[2];
const extension = process.argv[3];

// This program calls the module and prints the filenames it sends back
mymodule(directory, extension, function (err, files) {
    if (err) throw err;

  files.forEach(function (file) {
    console.log(file);
  });
});