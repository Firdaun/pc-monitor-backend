import { getSystemStats } from "../services/hardwareService.js"
import 'dotenv/config'

export const setupSystemSocket = (wss) => {
    wss.on('connection', (ws, req) => {
        const clientIp = req.socket.remoteAddress

        const clientKey = req.headers['x-api-key']
        const secretKey = process.env.SECRET_KEY

        if (clientKey !== secretKey) {
            console.log(`[!] Unauthorized connection attempt from ${clientIp} with key: ${clientKey}`)
            ws.close(1008, "Unauthorized: Invalid API Key")
            return
        }

        console.log(`[+] Android is connected with ID: ${clientIp}`)

        const intervalId = setInterval(async () => {
            const stats = await getSystemStats()
            if (stats) {
                const messageForAndroid = JSON.stringify({
                    type: 'system_stats',
                    data: stats
                })
                ws.send(messageForAndroid)
            }
            console.log(stats)
        }, 2000)

        ws.on('message', (message) => {
            console.log(`Received message from Android (${clientIp}): ${message}`)
        })

        ws.on('close', () => {
            console.log(`[-] Android (${clientIp}) disconected`)
            clearInterval(intervalId)
        })
    })
}