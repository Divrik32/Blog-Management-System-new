require("dotenv").config();
const mongoose = require("mongoose");
const Post = require("./models/Post");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

    console.log("MongoDB connected");

    const result = await Post.updateMany(
        { likes: { $type: "number" } },
        { $set: { likes: [] } }
    );

    console.log("Updated:", result.modifiedCount);

    mongoose.disconnect();

})
.catch(err => console.log(err));