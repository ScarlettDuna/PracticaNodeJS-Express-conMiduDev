const fs = require('node:fs'); // A partir de Node 16 se recomienda pone node:

const stats = fs.statSync('./archivo.txt');
console.log(
    stats.isFile(),
    stats.isDirectory(),
    stats.isSymbolicLink(),
    stats.size
);
