import express from "express";
import dotenv from "dotenv";


//File imports
import postRouter from "./src/views/postRouter.js";
import DBCONNECTION from "./src/config/db.config.js";

const app = express();

//Env config
dotenv.config();

//middlewares
app.use(express.json());

//Api endpoints
app.get("/",(req,res)=>{
    res.send("App is Running!");
});

//Routes
app.use("/post", postRouter);

//PORT NO
const PORTNO=process.env.PORTNO || 3001;

//Database connection
DBCONNECTION();


//Server runninig
app.listen(PORTNO,()=>{
    console.log(`App is Running on PORT ${PORTNO}`);
});







