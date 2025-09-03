import Order from "../models/orderModel.js";
import handleAsync from "../middleWare/handleAsync.js";
import HandleError from "../utils/handleError.js";
import Prodcut from "../models/productSchema.js";
import User from "../models/userModel.js";

//1 create order
export const createOrder = handleAsync(async(req, res, next) => {
    const {shippingInfo,orderItems,paymentInfo,itemPrice,taxPrice, shippingPrice,  totalPrice}  = req.body;
    const order = await Order.create({
         shippingInfo,
            orderItems,
          paymentInfo,
          itemPrice,
          taxPrice,
          shippingPrice,
          totalPrice,
          paidAt: Date.now(),
          user: req.user._id,

    })
     res.status(201).json({
          success: true,
            order  
     })
    })
    // getting single order 
export const getSingleOrder = handleAsync(async(req, res, next) => {
    const order = await Order.findById(req.params.id).populate("user", "name email");
    if(!order){
        return next(new HandleError("Order not found",404));
    }
    res.status(200).json({
        success: true,
        order
    })
})
// all my orders
export const allMyorders = handleAsync(async(req,res,next) => {
      const order = await Order.find({user:req.user.id});
      if(!order){
          return next(new HandleError("No orders found",404));
      }
      res.status(200).json({
          success: true,
          order
      })
})
//get all orders for admin
export const getAllOrders = handleAsync(async(req,res,next) => {
      const orders = await Order.find();
      let totalAmount = 0;
        orders.forEach((item) => {
            totalAmount += item.totalPrice;
        });
      if(!orders){
          return next(new HandleError("No orders found",404));
      }
      res.status(200).json({
          success: true,
          orders,
          totalAmount
      })
})
// update order status 
export const updateOrderStatus = handleAsync(async(req,res,next)=> {
       const order = await Order.findById(req.params.id)
      if(!order){
          return next(new HandleError("No orders found",404));
      }
   if(order.orderStatus === "delivered"){
      return next(new HandleError("this order is already been delivered",404));
   }
  await Promise.all(order.orderItems.map(item => updateQuantity(item.product,item.quantity)));
  

   order.orderStatus = req.body.status;
   if(order.orderStatus === "delivered"){
      order.deliveredAt = Date.now();
   }
   await order.save({validateBeforeSave:false})
   res.status(200).json({
        success:true,
        order

   })
})
async function updateQuantity(id,quantity){
       const product = await Prodcut.findById(id);
       if(!product){
            return next(new HandleError("No product found",404));
      }
       product.stock -= quantity
        await product.save({validateBeforeSave:false})
       }
 // delete order
 export const deleteOrder = handleAsync(async(req,res,next)=>{
      const order = await Order.findById(req.params.id);
       if(!order){
          return next(new HandleError("No orders found",404));
      }
      if(order.orderStatus !== "delivered"){
        return next(new HandleError("order was not delivered",404));
      
      }
      await Order.deleteOne({_id:req.params.id});
      res.status(200).json({
          success:true,
           message:"order has been deleted"
      })

 }) 

