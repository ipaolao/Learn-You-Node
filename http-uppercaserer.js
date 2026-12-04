// Http Uppercaserer #9
// Goal: Use the http module to create a web server that converts request characters to uppercase and returns them to the client
// Must use asynchronous I/O


// Load the HTTP and stream transformation modules
const http = require('http');
const map = require('through2-map');

// Create the server and handle each request
const server = http.createServer(function (request, response) {
  
    // Respond with a message if the request is not POST
  if (request.method !== 'POST') {
    return response.end('send me a POST\n');
  }

  // Convert incoming data to uppercase and send it back
  request.pipe(map(function (chunk) {
      return chunk.toString().toUpperCase();
    }))
    .pipe(response);
});

// Start the server on the port given 
server.listen(Number(process.argv[2]));