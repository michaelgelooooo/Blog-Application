const mongoose = require("mongoose");


// Represents a comment attached to a post
const commentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        comment: {
            type: String,
            required: [true, "Comment is required"],
            trim: true,
            maxlength: [5000, "Comment cannot exceed 5000 characters"]
        }
    },
    { timestamps: { createdAt: true, updatedAt: false } }
);


// Represents a post and its comments
const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true
        },
        content: {
            type: String,
            required: [true, "Content is required"]
        },
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        comments: [commentSchema]
    },
    { timestamps: true }
);


module.exports = mongoose.model("Post", postSchema);