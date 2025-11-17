import mongoose from "mongoose";



//post schema
const postSchema = new mongoose.Schema({
    postid:{
        type: Number,
        required: true,
    },
    id:{
        type: Number,
        required: true,  
    },
    name:{
        type: String,
        required: true,
    },
    content:{
        type: String,
        required: true,
    }
});

//Model/collection - post
const Post = mongoose.model("posts", postSchema);

export default Post;