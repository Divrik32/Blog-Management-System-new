const Comment = require("../models/Comment");

// add comment
exports.addComment = async (req, res) => {
  try {
    const { post, text } = req.body;

    const comment = await Comment.create({
      post,
      text,
      user: req.userId, //  logged in user automatically
    });

    res.status(201).json(comment);
  } catch (err) {
    console.log(err); // debug
    res.status(500).json({ message: err.message });
  }
};

// get comments of a post
exports.getComments = async (req,res)=>{
    try{
        const comments = await Comment.find({post:req.params.postId})
        .populate("user");

        res.json(comments);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}