const jwt = require("jsonwebtoken");


// Creates a signed access token for a user
module.exports.createAccessToken = (user) => {
    const data = {
        id: user._id,
        email: user.email,
        isAdmin: user.isAdmin
    };

    return jwt.sign(data, process.env.JWT_SECRET_KEY, { expiresIn: "1d" });
};

// Checks the bearer token and sets req.user
module.exports.verify = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).send({ error: "No token provided" });
    }

    const token = header.slice(7);

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decodedToken) => {
        if (err) {
            return res.status(401).send({ error: "Invalid or expired token" });
        }

        req.user = decodedToken;
        return next();
    });
};

// Checks that req.user is an admin
module.exports.verifyAdmin = (req, res, next) => {
    if (req.user.isAdmin) {
        return next();
    }

    return res.status(403).send({ error: "Action Forbidden" });
};

// Checks that req.user is not an admin
module.exports.verifyNotAdmin = (req, res, next) => {
    if (!req.user.isAdmin) {
        return next();
    }

    return res.status(403).send({ error: "Action Forbidden" });
};