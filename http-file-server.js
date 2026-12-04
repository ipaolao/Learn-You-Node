// Http file server #11
// Goal: Use the http core module to create a web server that serves a file
// Must use asynchronous I/O

// Load the HTTP and file system modules
const http = require('http');
const fs = require('fs');

// Create the server and handle each request
const server = http.createServer(function (request, response) {
  response.writeHead(200, { 'content-type': 'text/plain' });

  // Stream the file contents to this request's response
  fs.createReadStream(process.argv[3]).pipe(response);
});

// Start the server on the port given when the program is run
server.listen(Number(process.argv[2]));