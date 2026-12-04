// HTTP JSON API Server #13
// Goal: return time data as JSON from two API endpoints
// Must use asynchronous I/O

// Load the HTTP and URL modules
var http = require('http');
var url = require('url');

// Get the hour, minute, and second from a date
function parsetime (time) {
  return {
    hour: time.getHours(),
    minute: time.getMinutes(),
    second: time.getSeconds()
  }
}

// Get the milliseconds 
function unixtime (time) {
  return { unixtime: time.getTime() }
}


// Create the server and handle each request
const server = http.createServer(function (req, res) {
  const parsedUrl = new URL(req.url, 'http://example.com')
  const time = new Date(parsedUrl.searchParams.get('iso'))
  let result


  // Choose which time data to return based on the request path
  if (parsedUrl.pathname === '/api/parsetime') {
    result = parsetime(time);
  } else if (parsedUrl.pathname === '/api/unixtime') {
    result = unixtime(time);
  }

  // Send the result as JSON 
  if (result) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
  } else {

    // Send a 404 response if the path matched neither endpoint
    res.writeHead(404);
    res.end();
  }
});

server.listen(Number(process.argv[2]));