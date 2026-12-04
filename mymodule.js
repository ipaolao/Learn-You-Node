// Make it Modular #6 
// Goal: Use modules to print a list of files in the directory filtered by the extension
// Must use asynchronous I/O

const fs = require('fs');
const path = require('path');

// This module reads the directory and sends matching filenames back in a callback
module.exports = function (directory, extension, callback) {
  fs.readdir(directory, function (err, files) {
    if (err) return callback(err);

     const filteredFiles = files.filter(function (file) {
      return path.extname(file) === '.' + extension;
    });


    callback(null, filteredFiles);
  });
};