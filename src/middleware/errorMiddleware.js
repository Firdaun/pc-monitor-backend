export const errorHandler = (err, req, res, next) => {
    console.log(`[CRITICAL_ERROR] A system error occurred: ${err.message}`)
    res.status(500).json({
        success: false,
        message: "An unexpected error occurred. Please try again later.",
        error: err.message
    })
}