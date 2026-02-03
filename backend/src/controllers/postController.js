const Post = require("../models/Post");
const asyncHandler = require("../utils/asyncHandler");

exports.createPost = asyncHandler(async (req, res) => {
  const { text, imageUrl } = req.body;

  if (!text && !imageUrl) {
    return res.status(400).json({ message: "Post must contain text or imageUrl" });
  }

  const post = await Post.create({
    authorId: req.user._id,
    authorUsername: req.user.username,
    text: text || "",
    imageUrl: imageUrl || "",
    likes: [],
    comments: []
  });

  return res.status(201).json(post);
});

exports.getFeed = asyncHandler(async (req, res) => {
  const posts = await Post.find({}).sort({ createdAt: -1 });
  return res.json(posts);
});

exports.toggleLike = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const username = req.user.username;

  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const likedIndex = post.likes.findIndex((like) => like === username);
  if (likedIndex >= 0) {
    post.likes.splice(likedIndex, 1);
  } else {
    post.likes.push(username);
  }

  await post.save();
  return res.json({ likes: post.likes, likesCount: post.likes.length });
});

exports.addComment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ message: "Comment text is required" });
  }

  const post = await Post.findById(id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  post.comments.push({
    username: req.user.username,
    text: text.trim()
  });

  await post.save();
  return res.status(201).json({ comments: post.comments, commentsCount: post.comments.length });
});
