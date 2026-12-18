const Post = require("../models/Post");


// Create a post (authenticated users)
module.exports.createPost = async (req, res, next) => {
    try {
        const { title, content } = req.body;

        const newPost = new Post({
            title,
            content,
            // The author comes from the token, not the request body
            author: req.user.id
        });

        const savedPost = await newPost.save();

        return res.status(201).send(savedPost);
    } catch (err) {
        next(err);
    }
};

// List all posts (anyone)
module.exports.getAllPosts = async (req, res, next) => {
    try {
        const posts = await Post.find()
            .populate("author", "username")
            .sort({ createdAt: -1 });

        return res.status(200).send({ posts });
    } catch (err) {
        next(err);
    }
};

// Get one post and its comments (anyone)
module.exports.getPost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.postId)
            .populate("author", "username")
            .populate("comments.user", "username");

        if (!post) {
            return res.status(404).send({ error: "Post not found" });
        }

        return res.status(200).send({ post });
    } catch (err) {
        next(err);
    }
};

// Update a post (its author)
module.exports.updatePost = async (req, res, next) => {
    try {
        const { title, content } = req.body;

        const update = {};
        if (title !== undefined) update.title = title;
        if (content !== undefined) update.content = content;

        // Atomic find-and-update with ownership check
        const post = await Post.findOneAndUpdate(
            { _id: req.params.postId, author: req.user.id },
            update,
            { new: true, runValidators: true }
        );

        if (!post) {
            // Can't distinguish between "not found" and "not owner" - both are 404/403
            // We return 404 for both to avoid information leakage
            return res.status(404).send({ error: "Post not found" });
        }

        return res.status(200).send(post);
    } catch (err) {
        next(err);
    }
};

// Delete a post (its author or an admin)
module.exports.deletePost = async (req, res, next) => {
    try {
        let post;

        if (req.user.isAdmin) {
            // Admin can delete any post
            post = await Post.findByIdAndDelete(req.params.postId);
        } else {
            // Author can only delete their own posts - atomic check
            post = await Post.findOneAndDelete({
                _id: req.params.postId,
                author: req.user.id
            });
        }

        if (!post) {
            // Can't distinguish between "not found" and "not owner" - both are 404/403
            // We return 404 for both to avoid information leakage
            return res.status(404).send({ error: "Post not found" });
        }

        return res.status(200).send({ message: "Post deleted successfully" });
    } catch (err) {
        next(err);
    }
};

// Add a comment to a post (authenticated users)
module.exports.addComment = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.postId);

        if (!post) {
            return res.status(404).send({ error: "Post not found" });
        }

        const commentText = req.body.comment?.trim();

        if (!commentText) {
            return res.status(400).send({ error: "Comment is required" });
        }

        if (commentText.length > 5000) {
            return res.status(400).send({ error: "Comment cannot exceed 5000 characters" });
        }

        post.comments.push({
            // The commenter comes from the token, not the request body
            user: req.user.id,
            comment: commentText
        });

        await post.save();

        return res.status(201).send(post.comments[post.comments.length - 1]);
    } catch (err) {
        next(err);
    }
};