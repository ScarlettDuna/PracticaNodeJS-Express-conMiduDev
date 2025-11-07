const fs = require('node:fs/promises');
// solo para usar en modulos que no tengan funciones de promesas nativas
const { promisify } = requier('node:util')

const readFilePromise = promisify(fs.readFile); // Crea version con promesas de funciones que no trabajan con promesas

console.log("leyendo el primer archivo...");
fs.readFilePromise("./archivo.txt", 'utf-8')
    .then(text => {
        console.log("primer texto: ", text)
    })
console.log("haciendo cosas mientras se lee el archivo");

console.log("leyendo el segundo archivo...");
fs.readFilePromise("./archivo2.txt", 'utf-8')
    .then(text => {
        console.log("segundo texto: ", text)
    })
