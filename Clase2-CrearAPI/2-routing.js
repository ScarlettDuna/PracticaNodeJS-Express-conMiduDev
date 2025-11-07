const http = require('node:http')

// https://pokeapi.co/

// commonJS -> puedes importar json directamente
const dittoJSON = require('./pokemon/ditto.json')
const processRequest = (req, res) => {
    const { method, url } = req

    switch (method) {
        case 'GET':
            switch (url) {
                case '/pokemon/ditto':
                    res.setHeader('Content-Type', 'application/json; charset=utf-8')
                    return res.end(JSON.stringify(dittoJSON))
                default:
                    res.statusCode = 404
                    res.setHeader('Content-Type', 'text/html; charset=utf-8')
                    res.end('<h1>404</h4>')
            }
        case 'POST':
            switch (url) {
                case '/pokemon': {
                    let body = ''
                    // escuchar el evento data
                    req.on('data', chunck => {
                        body += chunck.toString()
                    })
                    req.on('end', () => {
                        const data = JSON.parse(body)
                        res.writeHead(201, {'Content-Type': 'application/json; charset=utf-8'})
                        res.end(JSON.stringify(data))
                    })
                    break
                }
                default:
                    res.statusCode = 404
                    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
                    res.end('404 Not found')
            }
    }
}
const server = http.createServer(processRequest)
server.listen(1234, () => {
    console.log(`server listening on port http://localhost:${1234}`)
})