const { readFile } = require('node:fs');
    
    // Async - Await: Asincróno secuencial. Espera a que un proceso este resulto para seguir.
    // función autoinvocada IIFE (Inmediatly Invoked Funcion Expression)
(   // Puedes usarlo para utilizar el async - await en modulos que normalmente no los soportan
    async () => {
        console.log("leyendo el primer archivo...");
        const text = await readFile('./archivo.txt', 'utf-8') // <- no continúa hasta que se resuelva. 
        console.log("primer texto: ",text)

        console.log("haciendo cosas mientras se lee el archivo");

        console.log("leyendo el segundo archivo...");
        const text2 = await readFile('./archivo2.txt', 'utf-8');
        console.log("segundo texto: ", text)
    }
)()
