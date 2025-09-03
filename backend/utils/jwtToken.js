export const jwtToken = (user,statusCode,res) => {
     const token  = user.getjwtToken();
     const option = {
        expires: new Date(Date.now() +
         process.env.JWT_EXPIRE_COOKIES * 24 * 60 * 60 * 1000),
         httpOnly: true
     }

 res.status(statusCode).cookie("token",token,option).json({
     success:true,
     user,
       token,
         message: "User logged in successfully"
 })
}