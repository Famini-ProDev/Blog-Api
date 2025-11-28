const postService = require("../services/post-service");

exports.createPost = async (req, res, next) => {
  try {
    const data = {
      ...req.body,
      author: req.user.id,
    };

    const post = await postService.createPost(data);
    res.status(201).json({ message: "Post created successfully", post });
  } catch (err) {
    next(err);
  }
};

exports.getPosts = async (req, res, next) => {
  try {
    const result = await postService.getPosts(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getPostById = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json({ post });
  } catch (err) {
    next(err);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (req.user.role !== "admin" && post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const updatedPost = await postService.updatePost(req.params.id, req.body);
    res.json({ message: "Post updated", post: updatedPost });
  } catch (err) {
    next(err);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (req.user.role !== "admin" && post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await postService.deletePost(req.params.id);
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    next(err);
  }
};

exports.toggleLikePost = async (req, res, next) => {
  try {
    const likes = await postService.toggleLike(req.params.id, req.user.id);
    if (likes === null)
      return res.status(404).json({ message: "Post not found" });

    res.json({ message: "Post like status updated", likes });
  } catch (err) {
    next(err);
  }
};

exports.toggleBookmarkPost = async (req, res, next) => {
  try {
    const bookmarks = await postService.toggleBookmark(
      req.params.id,
      req.user.id
    );

    if (bookmarks === null)
      return res.status(404).json({ message: "Post not found" });

    res.json({
      message: "Post bookmark status updated",
      bookmarks,
    });
  } catch (err) {
    next(err);
  }
};
