import HandleError from "../utils/handleError.js";



export default(err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Internal Server Error";
    //casting error

    if(err.name === "CastError"){
        const message  = `Resources not invalid ${err.path}`;
        err = new HandleError(message,404);
    }
    //duplicate error
    if(err.code === 11000){
         const message = `Duplicate ${Object.keys(err.keyValue)} entered`;
        err = new HandleError(message,400);
    }
        
   res.status(err.statusCode).json({
        success: false,
        message: err.message
        })
        
    
}