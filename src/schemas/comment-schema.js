const { z } = require("zod");

exports.createCommentSchema = z.object({
  postId: z.string().min(1, "Post ID is required"),
  content: z.string().min(1, "Content cannot be empty"),
});
