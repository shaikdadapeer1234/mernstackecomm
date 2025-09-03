import User from "../models/userModel.js"
import handleAsync from "../middleWare/handleAsync.js"
import HandleError from "../utils/handleError.js"
import { jwtToken } from "../utils/jwtToken.js";
import  sendEmail  from "../utils/sendEmail.js";
import crypto from "crypto";
import { v2 as cloudinary } from "cloudinary";
export const userRegister = handleAsync(async (req, res, next) => {
  const { name, email, password,avatar } = req.body;
   const myCloud = await cloudinary.uploader.upload(avatar,{
      folder:"avatar",
      width:150,
      crop:'scale'
   })
  const user = await User.create({
    name,
    email,
    password,
    avatar: {
      public_id: myCloud.public_id,
      url:myCloud.secure_url
    }

  });
  const token = user.getjwtToken();

  jwtToken(user, 201, res);
});
// login 

export const loginUser = handleAsync(async (req, res, next) => {
  const { email, password } = req.body;
  //checking email and password
  if (!email || !password) {
    return next(new HandleError("Please enter email and password", 400));
  }
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new HandleError("Invalid email or password", 401));
  }
  const passwordMatched = await user.verifyPassword(password);
  if (!passwordMatched) {
    return next(new HandleError("Invalid email or password", 401));
  }
  const token = user.getjwtToken();
  jwtToken(user, 200, res);

})
//logout user
export const logoutUser = handleAsync(async (req, res, next) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
    httpOnly: true
  }).json({
    success: true,
    message: "User logged out successfully"
  })
})
// reset token generation forgot password 
export const requestPasswordReset = handleAsync(async (req, res, next) => {
  const { email } = req.body;
  console.log("📩 Email received from request:", email);

  // normalize input
  const normalizedEmail = email.trim().toLowerCase();
  console.log("📩 Normalized Email:", normalizedEmail);

  const user = await User.findOne({ email: normalizedEmail });
  console.log("👤 User found:", user);

  if (!user) {
    return next(new HandleError("User not found with this email", 404));
  }

  let resetToken;
  try {
    resetToken = user.generatePasswordToken();
    console.log("🔑 Reset Token:", resetToken);

    await user.save({ validateBeforeSave: false });
  } catch (error) {
    console.log("❌ Error generating token:", error);
    return next(new HandleError("reset password was not done", 500));
  }

  const resetPasswordUrl = `${req.protocol}://${req.get('host')}/reset/${resetToken}`;
  console.log("🔗 Reset URL:", resetPasswordUrl);

  const message = `This link will expire in 30 minutes:\n\n${resetPasswordUrl}\n\nIf you did not request this, please ignore.`;

  try {
    await sendEmail({
      email: user.email,
      subject: "Password reset request",
      message,
    });

    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email} successfully`,
    });
  } catch (error) {
    console.log("❌ Email send error:", error);

    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });

    return next(new HandleError("Email could not be sent, try again later", 500));
  }
});

// reset password 
export const  resetPassword = handleAsync(async (req, res, next) => {
      
  const resetPasswordToken = crypto.createHash("sha256")
  .update(req.params.token).digest("hex");
  const user = await User.findOne({
         resetPasswordToken,
         resetPasswordExpire:{$gt:Date.now()}
  })
    if(!user){
        return next(new HandleError("reset password token is invalid or has been expired", 400));
    }
  const {password,confirmPassword} = req.body;
   if(password !== confirmPassword){
        return next(new HandleError("password does not match", 400));
   }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();
  jwtToken(user, 200, res);
})

// user profile update

export const getUserDetails = handleAsync(async (req, res, next) => {
      const user = await User.findById(req.user.id);
      console.log(user)
      if(!user){
        return next(new HandleError("User not found", 404));
      }
      res.status(200).json({
        success: true,
        user
        
      })
     
    
})

//password update

export const passwordUpdate = handleAsync(async(req,res,next)=> {
    const {oldPassword, newPassword, confirmPassword} = req.body;
    const user = await User.findById(req.user.id).select("+password");
    const isPasswordMatched = await user.verifyPassword(oldPassword);
    if(!isPasswordMatched){
        return next(new HandleError("old password is incorrect", 400));
    }
    
      if(newPassword !== confirmPassword){
        return next(new HandleError("password does not match", 400));
      }
      user.password = newPassword;
      await user.save();
    
      jwtToken(user, 200, res);
})

//update profile
export const updateProfile = handleAsync(async(req,res,next)=> {
       const {name,email,avatar} = req.body;
       const updateUserDetails = {
           name,email
       }
       if(avatar !== ""){
            const user = await User.findById(req.user.id);
            const imageId = user.avatar.public_id;
            await cloudinary.uploader.destroy(imageId)
            const myCloud = await cloudinary.uploader.upload(avatar,{
                   folder:"avatar",
                   width:150,
                   crop:'scale'
            })
          updateUserDetails.avatar = {
               public_id : myCloud.public_id,
               url: myCloud.secure_url
          }
       }
       
       const user = await User.findByIdAndUpdate(req.user.id,updateUserDetails,{
            new: true,
            runValidators: true
       });
       res.status(200).json({
           success: true,
           message: "Profile updated successfully",
           user
      })
       
})
// get all the user for admin
export const getAllUsers = handleAsync(async(req,res,next)=> {
    const users = await User.find();
    res.status(200).json({
        success: true,
        users
    })
})
// get single user details for admin
export const getSingleUserDetails = handleAsync(async(req,res,next)=> {
    const user = await User.findById(req.params.id);
    if(!user){
        return next(new HandleError("User not found", 404));
    }
    res.status(200).json({
        success: true,
        user
    })
})
// admin  changing role 
export const updateUserRole = handleAsync(async(req,res,next)=> {
    const {role} = req.body;
    const newUserRole = {
        role
    }
    const user = await User.findByIdAndUpdate(req.params.id, newUserRole, {
    
        new: true,
        runValidators: true}
    )
    if(!user){
        return next(new HandleError("User not found", 404));
    }
    res.status(200).json({
        success: true,
      
        user
    })
})
// admin delete user
export const deleteUser = handleAsync(async(req,res,next)=> {
    const user = await User.findByIdAndDelete(req.params.id);
    if(!user){
        return next(new HandleError("User not found", 404));
    }
    res.status(200).json({
        success: true,
        message: "User deleted successfully"
    })
})