// process te permite interactuar con el entorno de node.js
// argumentos de entrada 
console.log(process.argv)

// controlar el proceso y su salida
process.exit(0)  // todo ha ido bien y el proceso tiene que terminar
process.exit(1)  // ha habido algún error

// controlar los eventos
process.on('exit', () => {
    // limpiar los recursos
})

// current working directory
console.log(process.cwd()) // nos dice desde que carpeta estamos ejecutando el proceso

console.log(process.env.PEPITO) // variables de entorno