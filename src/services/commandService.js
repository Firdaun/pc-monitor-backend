import { exec } from 'child_process'
export const executeSystemCommand = (action) => {
    return new Promise((resolve, reject) => {
        let command = ''

        switch (action) {
            case 'shutdown':
                command = 'poweroff'
                break
            case 'restart':
                command = 'reboot'
                break
            case 'lock':
                command = 'loginctl lock-session'
                break
            default:
                return reject(new Error(`command '${action}' not recognized`))
        }

        console.log(`[EXEC] Execute commands: ${command}`)
        
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`[EXEC ERROR] failed: ${error.message}`)
                return reject(error)
            }
            resolve(stdout || `Command '${action}' executed successfully`)
        })
    })
}