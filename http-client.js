// Http client #7
// Goal: Use the http core module to make a GET request to a URL 
// Must use asynchronous I/O    


const http = require('http');
const url = process.argv[2];

// Get the URL from the command line 
http.get(url, function (response) {

// Set the encoding of the response to UTF8 to get a string
  response.setEncoding('utf8');
  response.on('data', function (data) {
    console.log(data);
  });
}).on('error', console.error);
