const commentService = require("../services/comment-service");

exports.createComment = async (req, res, next) => {
  try {
    const comment = await commentService.createComment(req.body, req.user.id);
    res.status(201).json({ message: "Comment created", comment });
  } catch (err) {
    next(err);
  }
};

exports.getCommentsByPost = async (req, res, next) => {
  try {
    const comments = await commentService.getCommentsByPost(req.params.postId);
    res.json({ comments });
  } catch (err) {
    next(err);
  }
};

exports.deleteComment = async (req, res, next) => {
  try {
    await commentService.deleteComment(req.params.id, req.user);
    res.json({ message: "Comment deleted" });
  } catch (err) {
    next(err);
  }
};
