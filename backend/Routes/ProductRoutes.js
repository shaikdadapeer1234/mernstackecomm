import express from "express";
import { createProducts, getAllProducts, updateProduct,deleteProduct, getSingleproduct, getAdminProducts, createProductReview, getProductReviews, deleteReview } from "../Controllers/ProductControllers.js";
import { userRoleBasedAuth, verifyUserAuth } from "../middleWare/userAuth.js";
const router = express.Router();

//routes 

router.route("/products").get(getAllProducts)

router.route("/admin/products").get(verifyUserAuth,userRoleBasedAuth("admin"),getAdminProducts);
router.route("/products").post(verifyUserAuth,userRoleBasedAuth("admin"),createProducts);
router.route("/products/:id").put(verifyUserAuth,userRoleBasedAuth("admin"),updateProduct)
.delete(verifyUserAuth,userRoleBasedAuth("admin"),deleteProduct)
.get(getSingleproduct);
router.route("/review").put(verifyUserAuth,createProductReview);
router.route("/review/:id").get(getProductReviews);
router.route("/reviews").delete(verifyUserAuth,deleteReview);




export default router;
