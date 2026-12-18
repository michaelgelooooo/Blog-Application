const User = require("../models/User");
const bcrypt = require("bcrypt");
const auth = require("../middleware/auth");


// Register a new account (anyone)
module.exports.registerUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).send({
                error: "Password must be at least 8 characters"
            });
        }

        // Require at least one uppercase, one lowercase, and one number
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).send({
                error: "Password must contain at least one uppercase letter, one lowercase letter, and one number"
            });
        }

        const newUser = new User({
            username,
            email,
            password: await bcrypt.hash(password, 10)
        });

        await newUser.save();

        return res.status(201).send({ message: "Registered Successfully" });
    } catch (err) {
        next(err);
    }
};

// Log in and return an access token (anyone)
module.exports.loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).send({
                error: "Email and password are required"
            });
        }

        const user = await User.findOne({ email }).select("+password");

        const isPasswordCorrect =
            user && (await bcrypt.compare(password, user.password));

        if (!isPasswordCorrect) {
            return res.status(401).send({
                error: "Incorrect email or password"
            });
        }

        return res.status(200).send({
            access: auth.createAccessToken(user)
        });
    } catch (err) {
        next(err);
    }
};

// Get the signed-in user's profile (authenticated users)
module.exports.getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).send({ error: "User not found" });
        }

        return res.status(200).send({ user });
    } catch (err) {
        next(err);
    }
};