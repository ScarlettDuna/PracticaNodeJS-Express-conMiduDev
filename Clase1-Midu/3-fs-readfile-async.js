const fs = require('node:fs');

console.log("leyendo el primer archivo...");
fs.readFile("./archivo.txt", 'utf-8', (err, text) => { //forma asincrona; ejecuta la función callback cuando acaba de leer
    console.log(text)
}); 
console.log("haciendo cosas mientras se lee el archivo");

console.log("leyendo el segundo archivo...");
fs.readFile("./archivo2.txt", 'utf-8', (err, text) => {
    console.log(text);
});

