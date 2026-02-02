const express = require('express');

const app = express();

app.use((req, res, next) => {
  res.setHeader('Content-type', 'text/html');
  next();
});

app.use((req, res, next) => {
  res.send('<h2>Hello!</h2>');
});

app.listen(3000);
