const ditto = require('./pokemon/ditto.json')
const express = require('express')

const app = express()
app.disable('x-powered-by') // Evita que enseñe que estás usando Express

//middleware
app.use((req, res, next) => {
    if (req.method !== 'POST') return next()
    if (req.headers['content-type'] !== 'application/json') return next()
    // solo llegan request que son post y que tienen herader content-type application/json 
    let body = ''
    // escuchar el evento data
    req.on('data', chunck => {
        body += chunck.toString()
    })
    req.on('end', () => {
        const data = JSON.parse(body)
        data.timestamp = Date.now()
        // mutar la request y meter la informaicón en el req.body
        req.body = data
        next()// <- importantísimo
    })
}) // todo esto se puede resumir en app.use(express.json())

const PORT = process.env.PORT ?? 1234

app.get('/pokemon/ditto', (req, res) => {
    res.json(ditto)
})

app.post('/pokemon', (req, res) => {
    res.status(201).json(req.body)
})
// lee de arriba a abajo, por lo que el control de errores debe ser el último
app.use((req, res) => { //default
    res.status(404).send('<h1>404 Not found</h1>')
})
app.listen(PORT, () => {
    console.log(`server listening on port http://localhost:${PORT}`)
})