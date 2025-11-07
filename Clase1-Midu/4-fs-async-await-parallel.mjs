// Esto solo en los módulos nativos que no tienen promesas nativas

import { readFile } from 'node:fs/promises';

Promise.all([
    readFile('archivo.txt', 'utf-8'),
    readFile('archivo2.txt', 'utf-8')
]).then(([text, secondText]) => {
    console.log("Primer archivo: ", text)
    console.log("Segundo archivo: ", secondText)
})

// Es el que mejor rendimiento da de procesador. 