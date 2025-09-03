import User from "../models/userModel.js";
import HandleError from "../utils/handleError.js";
import  jwt from "jsonwebtoken";

export const verifyUserAuth = async(req, res, next) => {
 try {
     const {token}  = req.cookies;
      console.log(token);
      if(!token) {
        return next(new HandleError("Please login to access this resource",401));
      }
      const decodedData = jwt.verify(token,process.env.JWT_SECRECT_KEY)
        console.log(decodedData);
        req.user = await User.findById(decodedData.id);
        console.log("Authenticated User:", req.user);
        next();
        
      
 } catch (error) {
    return next(new HandleError("Please login to access this resource",401));
 }
   

}
// user authentication middleware based on role 

export  const   userRoleBasedAuth = (...roles) => {
      return (req,res,next) => {
         if(!roles.includes(req.user.role)){
            return next(new HandleError(`Role: ${req.user.role} is not allowed to access this resource`,403));
         }
         next();
      }
     
    
}