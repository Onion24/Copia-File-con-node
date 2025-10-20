const fs = require('fs');

const readStream = fs.createReadStream('input.txt');

const writeStream = fs.createWriteStream('output.txt');

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Copia completata.');
});

readStream.on('error', (err) => {
  console.error('Errore in lettura.', err);
});

writeStream.on('error', (err) => {
  console.error('Errore in scrittura.', err);
});
