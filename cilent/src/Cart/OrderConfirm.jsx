import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import "../CartStyles/OrderConfirm.css"
import { useSelector } from 'react-redux';
import CheckoutPath from './CheckoutPath';
function OrderConfirm() {
     const {shippingInfo,cartItems}  = useSelector((state) => state.cart);
    const {user} = useSelector((state) => state.user);
    console.log(shippingInfo,cartItems,user);
     const subTotal = cartItems.reduce((acc,item)=> acc + item.price * item.quantity, 0);
   const tax = subTotal * 0.18;
   
   const shipping = subTotal > 1000 ? 0 : 50;
   const total = subTotal + tax + shipping;

  return (
    <>
     <Navbar/>
       <CheckoutPath activePath= {1}/> 
     
       <div className="confirm-container">
        <h1 className="confirm-header">Order Confirmed</h1>
        <div className="confirm-table-container">
            <table className="confirm-table">
                <caption>Order Confirmation</caption>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Address</th>
                    </tr>
                </thead>
                <tbody>
                     <tr>
                        <td>
                       {user.name}
                        </td>
                        <td>
                       {shippingInfo.phoneNumber}
                        </td>
                        <td>
                       {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.state}, {shippingInfo.country} - {shippingInfo.pincode}
                        </td>
                     </tr>
                 
                </tbody>

            </table>
             <table className="confirm-table cart-table">
                <caption>Cart Items</caption>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>

                    </tr>
                </thead>
                <tbody>
                    {cartItems.map(item => (
                        <tr key={item.id}>
                            <td><img src={item.image} alt={item.name} /></td>
                            <td>{item.name}</td>
                            <td>{item.quantity}</td>
                            <td>{item.price}</td>
                            <td>{item.quantity * item.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
              <table className="confirm-table cart-table">
                <thead>
                    <tr>
                        <th>SubTotal</th>
                        <th>Shipping Charges</th>
                        <th>Gst</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                     <tr>
                       <td>${subTotal.toFixed(2)}</td>
                       <td>${shipping.toFixed(2)}</td>
                       <td>${tax.toFixed(2)}</td>
                       <td>${total.toFixed(2)}</td>
                     </tr>
                </tbody>
              </table>
              <button className="proceed-button">Processed the Payment</button>
        </div>
       </div>
     <Footer/>
    </>
  )
}

export default OrderConfirm