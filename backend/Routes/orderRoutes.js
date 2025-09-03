import express from "express";
import { userRoleBasedAuth, verifyUserAuth } from "../middleWare/userAuth.js";
import { allMyorders, createOrder, deleteOrder, getAllOrders, getSingleOrder, updateOrderStatus } from "../Controllers/orderController.js";


const router = express.Router();

router.route("/new/order").post(verifyUserAuth,createOrder);
router.route("/admin/order/:id").get(verifyUserAuth,userRoleBasedAuth("admin") ,getSingleOrder)
.put(verifyUserAuth,userRoleBasedAuth("admin"),updateOrderStatus)
.delete(verifyUserAuth,userRoleBasedAuth("admin"),deleteOrder)
router.route("/admin/order").get(verifyUserAuth,userRoleBasedAuth("admin") ,getAllOrders);
router.route("/order/user").get(verifyUserAuth, allMyorders)
export default router;