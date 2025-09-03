import express from "express";
import { deleteUser, getAllUsers, getSingleUserDetails, getUserDetails, loginUser, logoutUser, passwordUpdate, requestPasswordReset, resetPassword, updateProfile, updateUserRole, userRegister } from "../Controllers/userController.js";
import { userRoleBasedAuth, verifyUserAuth } from "../middleWare/userAuth.js";
const router = express.Router();

router.route("/register").post(userRegister);
router.route("/login").post(loginUser);
router.route("/logout").post(logoutUser);
router.route("/password/forgot").post(requestPasswordReset);
router.route("/reset/:token").post(resetPassword);
router.route("/profile").get(verifyUserAuth,getUserDetails);
router.route("/password/update").put(verifyUserAuth,passwordUpdate);
router.route("/update/profile").put(verifyUserAuth,updateProfile);
router.route("/admin/users").get(verifyUserAuth,userRoleBasedAuth("admin"),getAllUsers);
router.route("/admin/user/:id").get(verifyUserAuth,userRoleBasedAuth("admin"),getSingleUserDetails)
.put(verifyUserAuth,userRoleBasedAuth("admin"),updateUserRole)
.delete(verifyUserAuth,userRoleBasedAuth("admin"),deleteUser) 

export default router;
