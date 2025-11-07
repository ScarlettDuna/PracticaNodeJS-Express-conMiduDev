const http = require('node:http')
const fs = require('node:fs')

const desiredPort = process.env.PORT ?? 1234
// node --watch "path" - para que se actualice en tiempo real 
// otra opción de nodemon
const processRequest = (req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8') // 'text/plain
    if (req.url === '/'){
        res.statusCode = 200 // OK
        res.end('<h1>Bienvenido a mi página de inicio</h1>')
    } else if (req.url === '/contacto') {
        res.statusCode = 200 // Se puede omitir, ya que si hay respuesta es la que va por defecto
        res.end('<h1>Contacto</h1>')
    } else if (req.url === '/imagen') {
        fs.readFile('./Clase2-CrearAPI/10K-Mentalplan.png', (err, data) => { // Cuidado con el path 
            if (err) {
                console.log(err)
                res.statusCode = 500
                res.end('500 interal Server Error')
            } else {
                res.statusCode = 200
                res.setHeader('Content-Type', 'image/png')
                res.end(data)
            }
        })
    } else {
        res.statusCode = 404
        res.end('<h1>Not found</h1>')
    }
}

const server = http.createServer(processRequest)

server.listen(desiredPort, () => {
    console.log(`Server is listening in port http://localhost:${desiredPort}`)
})
