// Http collect #8
// Goal: Use the http core module to make a GET request to a URL and collect all data from the server
// Must use asynchronous I/O

// Load the HTTP and collects all responses into a single string 
const http = require('http');
const bl = require('bl');


// Send a GET request to the URL from the command line
http.get(process.argv[2], function callback(response) {
  response.pipe(bl(function callback(err, data) {
    if (err) return console.error(err);

    //Convert data to string 
    const text = data.toString();
    console.log(text.length);
    console.log(text);
  }));
});


//Note: Newest version of bl, 7.0.19, uses a different module style 
//Note: If you want to match the example in learnyounode, install npm install bl@6