const mongoose = require("mongoose");


// Represents a registered user account
const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required"],
            unique: true,
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Email invalid"]
        },
        // Excludes the password from queries unless explicitly selected
        password: {
            type: String,
            required: [true, "Password is required"],
            select: false
        },
        isAdmin: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);


module.exports = mongoose.model("User", userSchema);