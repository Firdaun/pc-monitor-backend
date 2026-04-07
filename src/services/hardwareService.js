import si from 'systeminformation';

export const getSystemStats = async () => {
    try {
        const cpu = await si.currentLoad()
        const mem = await si.mem()
        const temp = await si.cpuTemperature()
        return {
            cpu_usage: parseFloat(cpu.currentLoad.toFixed(1)),
            cpu_temp: temp.main || 0,
            ram_total: parseFloat((mem.total / 1024 / 1024 / 1024).toFixed(2)),
            ram_used: parseFloat((mem.active / 1024 / 1024 / 1024).toFixed(2)),
        }
    } catch (error) {
        console.error("Failed to read hardware stats:", error)
        return null
    }
}