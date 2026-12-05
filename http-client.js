// Http client #7
// Goal: Use the http core module to make a GET request to a URL 
// Must use asynchronous I/O    

// require() loads the built in http module
const http = require('http');
const url = process.argv[2];

// http.get sends a GET request to the url 
http.get(url, function (response) {

// Set the encoding of the response to UTF8 to get a string
// convert each chunk of data into a string
  response.setEncoding('utf8');
  response.on('data', function (chunk) {
    console.log(chunk);
  });
}).on('error', console.error);
