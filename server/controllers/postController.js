const Post = require("../models/Post");

// create post
exports.createPost = async (req, res) => {
  try {

    let tags = [];

    if (req.body.tags) {
      tags = JSON.parse(req.body.tags);
    }

    const post = new Post({
      title: req.body.title,
      content: req.body.content,
      category: req.body.category,
      tags,
      author: req.userId,
      image: req.file ? req.file.filename : ""
    });

    await post.save();

    res.json(post);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// get all posts
exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author")
            .populate("category");

        res.json(posts);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

// get single post by ID
exports.getPostById = async (req, res) => {
    try {
        const postId = req.params.id;

        const post = await Post.findById(postId)
            .populate("author")
            .populate("category");

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(post);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// update post
exports.updatePost = async (req, res) => {
  try {

    let updateData = { ...req.body };

    if (req.body.tags) {
      updateData.tags = JSON.parse(req.body.tags);
    }

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(post);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// delete post
exports.deletePost = async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);
        res.json({ message: "Post deleted" });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

// get posts by tag
exports.getPostsByTag = async (req, res) => {
    try {
        const { tag } = req.params;

        const posts = await Post.find({
            tags: { $regex: `^${tag}$`, $options: "i" }
        })
            .populate("author")
            .populate("category");

        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// like controller
exports.likePost = async (req, res) => {
    try {

        const { userId } = req.body;

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // already liked check
        if (post.likes.includes(userId)) {
            return res.json({
                message: "Already liked",
                likesCount: post.likes.length
            });
        }

        post.likes.push(userId);

        await post.save();

        res.json({
            message: "Liked",
            likesCount: post.likes.length,
            post: post
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// unlike controller
exports.unlikePost = async (req, res) => {
    try {

        const { userId } = req.body;

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        // check if not liked
        if (!post.likes.some(id => id.toString() === userId)) {
            return res.json({
                message: "Not liked yet",
                likesCount: post.likes.length
            });
        }

        // remove userId from likes
        post.likes = post.likes.filter(
            id => id.toString() !== userId
        );

        await post.save();

        res.json({
            message: "Unliked",
            likesCount: post.likes.length,
            post: post
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// get posts by category
exports.getPostsByCategory = async (req, res) => {
    try {

        const { categoryId } = req.params;

        const posts = await Post.find({
            category: categoryId
        })
            .populate("author")
            .populate("category")
            .sort({ createdAt: -1 });;

        res.json(posts);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};