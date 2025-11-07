// Crear un servidor desde cero
const http = require('node:http')
const { findAvailablePort } = require('./10-free-port.js')
// pasar por variable de entorno "PORT=1234 node 9-http.js"
const port = process.env.PORT ?? 3000

const server = http.createServer((req, res) => {
    console.log('request received');
    res.end('Hola mundo!')
})

// si usamos puerto cero utiliza el primero disponible - usar solo en desarrollo

// server.listen(3000, () => {
//    console.log(`Server is listening in port http://localhost:${server.address().port}`)
//})

findAvailablePort(3000).then(port => {
    server.listen(port, () => {
        console.log(`Server is listening in port http://localhost:${server.address().port}`)
    })
})