const express = require("express");
const rateLimit = require("express-rate-limit");
const userController = require("../controllers/user");
const { verify } = require("../middleware/auth");


const router = express.Router();


// Rate limiter for auth endpoints: 5 requests per minute
const authLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 5, // limit each IP to 5 requests per windowMs
    message: { error: "Too many requests, please try again later" },
    standardHeaders: true,
    legacyHeaders: false
});


// POST /users/register - register an account
router.post("/register", authLimiter, userController.registerUser);
// POST /users/login - log in and get an access token
router.post("/login", authLimiter, userController.loginUser);
// GET /users/profile - get the signed-in user's profile
router.get("/profile", verify, userController.getProfile);


module.exports = router;