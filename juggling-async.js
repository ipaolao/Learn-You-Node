// Juggling Async #9
// Goal: collect three URL responses and print them in the same order as the URLs
// Must use asynchronous I/O

// Load the HTTP module, create an array for the responses and start the counter
const http = require('http');
const results = [];
let count = 0;

// Print the responses in the same order as the URLs
function printResults() {
  for (let i = 0; i < 3; i++) {
    console.log(results[i]);
  }
}

// GET request for the URL at the given index 
function httpGet(index) {
  http.get(process.argv[2 + index], function (response) {
    response.setEncoding('utf8');


    let body = '';
    response.on('data', function (chunk) {
      body += chunk;
    });

    // Save the response at the position matching its URL
    response.on('end', function () {
      results[index] = body;
      count++;

      // Print the responses after all three have finished
      if (count === 3) {
        printResults();
      }
    });
  });
}

for (let i = 0; i < 3; i++) {
  httpGet(i);
}