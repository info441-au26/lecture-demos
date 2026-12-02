
import express from 'express'
import logger from 'morgan';
import path from 'path';
import url from 'url';

import { createServer } from 'node:http'
import { WebSocket, WebSocketServer } from 'ws'

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
app.use(logger('dev'));
app.use(express.json());

const server = createServer(app)

const wss = new WebSocketServer({
    server,
    path: '/chat',
})

wss.on('listening', () => {
    console.log("WebSocketServer started!!")
})

wss.on('connection', ws => {
    console.log("someone connected!")

    ws.on('message', (data) => {
        const message = data.toString()

        if (message === "ping") {
            // if we haven't received a ping in a while, assume client's gone.
            ws.send("pong");
        }

        console.log(message)
        for (const client of wss.clients) {
            client.send(message)
        }
    })
})

app.get('/api', (req, res) => {
    res.send("OK")
})

app.use(express.static(path.join(__dirname, 'public')));
server.listen(3000, () => {
    console.log("Example app listening at http://localhost:3000")
})