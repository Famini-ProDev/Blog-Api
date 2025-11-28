const Comment = require("../models/comment-model");
const Post = require("../models/post-model");

class CommentService {
  async createComment({ postId, content, parentCommentId }, userId) {
    const post = await Post.findById(postId);
    if (!post) throw new Error("Post not found");

    const comment = new Comment({
      post: postId,
      user: userId,
      content,
      parentComment: parentCommentId || null,
    });

    return await comment.save();
  }

  async getCommentsByPost(postId) {
    return await Comment.find({ post: postId })
      .sort({ createdAt: -1 })
      .populate("user", "name email");
  }

  async deleteComment(commentId, user) {
    const comment = await Comment.findById(commentId);
    if (!comment) throw new Error("Comment not found");

    if (user.role !== "admin" && !comment.user.equals(user.id)) {
      throw new Error("Not authorized");
    }

    await comment.deleteOne();
    return true;
  }
}

module.exports = new CommentService();
