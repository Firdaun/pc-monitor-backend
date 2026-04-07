import 'dotenv/config'

export const requireAuth = (req, res, next) => {
    const clientKey = req.headers['x-api-key']

    const secretKey = process.env.SECRET_KEY

    if (!clientKey) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized: No key provided"
        })
    }

    if (clientKey !== secretKey) {
        return res.status(403).json({
            success: false,
            message: "Forbidden: Invalid key"
        })
    }

    next()
}