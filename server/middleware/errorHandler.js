// Converts known API errors into HTTP responses
module.exports = (err, req, res, next) => {
    console.error(err);

    if (err.name === "ValidationError") {
        err.status = 400;
        err.message = Object.values(err.errors)
            .map((e) => e.message)
            .join(", ");
    } else if (err.name === "CastError") {
        err.status = 400;
        err.message = "Invalid ID or value";
    } else if (err.code === 11000) {
        err.status = 409;
        err.message = "Email or username already exists";
    } else if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
        err.status = 401;
        err.message = "Invalid or expired token";
    }

    const statusCode = err.status || 500;
    const message = statusCode === 500 ? "Internal Server Error" : err.message;

    res.status(statusCode).json({ error: message });
};