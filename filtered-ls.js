// Filtered ls #5
// Goal: prints a list of files in a given directory filtered by the extension of the files


// Load the file system and path modules
const fs = require('fs');
const path = require('path');

// Get the directory and extension from the command line arguments
const directory = process.argv[2];
const extension = `.${process.argv[3]}`;

// Read the directory asynchronously
fs.readdir(directory, function callback(err, files) {
  if (err) throw err;

  // filter files with the given extension and print them to the console
  files
    .filter(file => path.extname(file) === extension)
    .forEach(file => console.log(file));
});
// Ex. Run manually: node filtered-ls.js "folder path" js 