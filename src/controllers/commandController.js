import { executeSystemCommand } from "../services/commandService.js"

export const handleCommand = async (req, res) => {
    const { action } = req.body
    if (!action) {
        return res.status(400).json({
            success: false,
            message: "Invalid format. Enter the type of action (shutdown/restart/lock)"
        })
    }
    try {
        await executeSystemCommand(action)

        res.status(200).json({
            success: true,
            message: `PC successfully received the command: ${action}`
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: `Failed to execute command: ${error.message}`,
            error: error.message
        })
    }
}