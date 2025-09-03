import app from  "./app.js";
import dotenv from "dotenv";
import { mongooseConnect } from "./config/db.js";
import { v2 as cloudinary } from "cloudinary";

dotenv.config({ path: "backend/config/config.env" });

const port  = process.env.PORT || 3000;

mongooseConnect();
cloudinary.config({
     cloud_name:process.env.CLOUDINARY_NAME,
     api_key:process.env.API_KEY,
     api_secret:process.env.API_SECRET
})
// handle uncaught expections error
process.on("uncaughtException",(err)=> {
    console.log(`Error: ${err.message}`);
    console.log("Shutting down the server due to uncaught exception");
    process.exit(1)
     
})
const server = app.listen(process.env.PORT,()=> {
    console.log(`Server is running on port ${process.env.PORT}`);
})



process.on("unhandledRejection", (err) => {
    console.log(`Error: ${err.message}`);
    console.log("Shutting down the server due to unhandled promise rejection");
    server.close(()=> {
        process.exit(1);
    })
    
})