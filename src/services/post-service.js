const Post = require("../models/post-model");

class PostService {
  async createPost(data) {
    const post = new Post(data);
    return await post.save();
  }

  async getPosts(queryParams) {
    const page = parseInt(queryParams.page) || 1;
    const limit = Math.min(parseInt(queryParams.limit) || 10, 100);
    const skip = (page - 1) * limit;

    const { category, tags, q, sortBy } = queryParams;

    const filter = { isPublished: true };
    if (category) filter.category = category;
    if (tags) filter.tags = { $in: tags.split(",") };

    let query = Post.find(filter).populate("author", "name email");

    if (q) {
      query = query.find({ $text: { $search: q } });
    }

    if (sortBy) {
      const [field, order] = sortBy.split(":");
      query = query.sort({ [field]: order === "desc" ? -1 : 1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const total = await Post.countDocuments(filter);
    const posts = await query.skip(skip).limit(limit);

    return { page, limit, total, posts };
  }

  async getPostById(id) {
    return await Post.findById(id).populate("author", "name email");
  }

  async updatePost(id, updates) {
    return await Post.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
  }

  async deletePost(id) {
    return await Post.findByIdAndDelete(id);
  }

  async toggleLike(id, userId) {
    const post = await Post.findById(id);
    if (!post) return null;

    const index = post.likes.indexOf(userId);

    if (index === -1) {
      post.likes.push(userId);
    } else {
      post.likes.splice(index, 1);
    }

    await post.save();
    return post.likes.length;
  }

  async toggleBookmark(id, userId) {
    const post = await Post.findById(id);
    if (!post) return null;

    const index = post.bookmarks.indexOf(userId);

    if (index === -1) {
      post.bookmarks.push(userId);
    } else {
      post.bookmarks.splice(index, 1);
    }

    await post.save();
    return post.bookmarks.length;
  }
}

module.exports = new PostService();
