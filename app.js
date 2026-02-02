const http = require('http');

const server = http.createServer((request, response) => {
  // response.write('hello there!');

  // response.setHeader('Content-type', 'text/plain');
  response.setHeader('Content-type', 'text/html');
  response.write('<h1>hello there!</h1>');
  response.end();
});

server.listen(3000);
