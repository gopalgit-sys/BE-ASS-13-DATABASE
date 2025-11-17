import { Router } from "express";
import Post from "../models/post.js";

//router
const postRouter = Router();

// End points
//Get All posts
postRouter.get("/getpost", async(req,res)=>{
   try{
    const Posts = await Post.find();
    res.json(Posts);
   }catch(error){
    res.status(500).json({error: error.message});
   }
});

//Add a post
postRouter.post("/addpost", async(req,res)=>{
    try{
        const {postid, id, name, content} = req.body;

        const newPost = new Post({postid, id, name, content});
        await newPost.save();
        res.json({message: "Post added successfuly", newPost});
    }catch(error){
        res.status(500).json({error: error.message});
    }
});

//Delete a post
postRouter.delete("/delpost/:id", async(req,res)=>{
    try{
        const {id} = req.params;
        const deletePost = await Post.findByIdAndDelete(id);
        if(!deletePost){
            return res.status(400).json({message: "Post not found"});
        }
        res.json({message: "Post deleted successfully"});
    }catch(error){
        res.status(500).json({error: error.message});
    }
});

//Update a post
postRouter.patch("/post/:id", async(req,res)=>{
    try{
    const {id} = req.params;

    const UpdatePost = await Post.findByIdAndUpdate(id, req.body,{new:true});

    if(!UpdatePost){
        return res.status(400).json({message: "Post not found"});
    }
    res.json({message: "Post updated successfully", UpdatePost});
}catch(error){
    res.status(500).json({error: error.message});
}
});

export default postRouter;


