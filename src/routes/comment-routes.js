const express = require("express");
const router = express.Router();
const commentController = require("../controllers/comment-controller");
const auth = require("../middlewares/auth");
const validate = require("../middlewares/validate");
const { createCommentSchema } = require("../schemas/comment-schema");

router.post(
  "/",
  auth,
  validate(createCommentSchema),
  commentController.createComment
);
router.get("/post/:postId", commentController.getCommentsByPost);
router.delete("/:id", auth, commentController.deleteComment);

module.exports = router;
