
import express from "express";
import product from "./Routes/ProductRoutes.js";
import errorMiddleware from "./middleWare/error.js";
import register from "./Routes/userRoutes.js";
import cookieParser from "cookie-parser";
import order from "./Routes/orderRoutes.js";
import fileUpload  from "express-fileupload";



const app = express();
//middleware

app.use(express.json());
app.use(cookieParser());
app.use(fileUpload());
//routes 
app.use("/api/v1",product)
app.use("/api/v1",register)
app.use("/api/v1",order);

// ✅ Last: error middleware after routes
app.use(errorMiddleware);


export default app;