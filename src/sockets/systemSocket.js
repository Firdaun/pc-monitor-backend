import { getSystemStats } from "../services/hardwareService.js"

export const setupSystemSocket = (wss) => {
    wss.on('connection', (ws, req) => {
        const clientIp = req.socket.remoteAddress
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