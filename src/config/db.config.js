import mongoose from "mongoose";
import { config } from "dotenv";


//Env
config();

//Connect with Database
const DBCONNECTION = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_ATLAS);
        console.log("MongoDB Connected successfully");
    }catch(error){
        console.error("MongoDB Connection failed:", error.message);
        process.exit(1);
    }
};

export default DBCONNECTION;
