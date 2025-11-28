const express = require("express");
const router = express.Router();
const postController = require("../controllers/post-controller");
const auth = require("../middlewares/auth");
const admin = require("../middlewares/admin");
const validate = require("../middlewares/validate");
const {
  createPostSchema,
  updatePostSchema,
} = require("../schemas/post-schema");

// Public routes
router.get("/", postController.getPosts);
router.get("/:id", postController.getPostById);

// Protected routes (user)
router.post("/", auth, validate(createPostSchema), postController.createPost);
router.put("/:id", auth, validate(updatePostSchema), postController.updatePost);
router.delete("/:id", auth, postController.deletePost);
router.patch("/:id/like", auth, postController.toggleLikePost);
router.patch("/:id/bookmark", auth, postController.toggleBookmarkPost);

module.exports = router;
