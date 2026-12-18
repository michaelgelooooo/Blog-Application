const express = require("express");
const postController = require("../controllers/post");
const { verify } = require("../middleware/auth");


const router = express.Router();


// POST /posts - create a post
router.post("/", verify, postController.createPost);
// GET /posts - list all posts
router.get("/", postController.getAllPosts);
// GET /posts/:postId - get a post and its comments
router.get("/:postId", postController.getPost);
// PATCH /posts/:postId - update a post
router.patch("/:postId", verify, postController.updatePost);
// DELETE /posts/:postId - delete a post
router.delete("/:postId", verify, postController.deletePost);
// POST /posts/:postId/comments - add a comment
router.post("/:postId/comments", verify, postController.addComment);


module.exports = router;

