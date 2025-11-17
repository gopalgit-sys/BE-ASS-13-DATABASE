import mongoose, { Schema} from "mongoose";

// post schema
const postSchema = new Schema({
    postId: Number,
    id: Number,
    name: String,
    content : String
});

//Creat a  model collection
const ContentModel = mongoose.model("posts", postSchema);

export default ContentModel;