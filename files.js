const fs = require('fs');
// console.log(fs);

fs.writeFile('user-data.txt', 'username=John', (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log('Write Succeeded!');
  }
});

fs.readFile('user-data.txt', (err, data) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(data.toString());
});
