// Time Server #10
// Goal: send the current date and time to each TCP connection

// Load the TCP networking module
const net = require('net');

// Add a leading zero too single digits
function addzero(number) {
  return String(number).padStart(2, '0');
}

// Create the server and handle each connection
const server = net.createServer(function (socket) {
  const date = new Date();

  // Format the date and time as YYYY-MM-DD hh:mm
  const formattedDate =
    date.getFullYear() + '-' +
    addzero(date.getMonth() + 1) + '-' +
    addzero(date.getDate()) + ' ' +
    addzero(date.getHours()) + ':' +
    addzero(date.getMinutes()) + '\n';

    socket.end(formattedDate);
});

server.listen(Number(process.argv[2]));