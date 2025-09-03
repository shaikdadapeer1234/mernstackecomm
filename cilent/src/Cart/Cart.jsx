import React from 'react'
import "../CartStyles/Cart.css"
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartItem from './CartItem'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
const Cart = () => {
    const{cartItems} = useSelector((state) => state.cart)
    console.log(cartItems);
    
   const subTotal = cartItems.reduce((acc,item)=> acc + item.price * item.quantity, 0);
   const tax = subTotal * 0.18;
   
   const shipping = subTotal > 1000 ? 0 : 50;
   const total = subTotal + tax + shipping;
   const navigate = useNavigate();
   const handleCheckout = () => {
       navigate(`/login?redirect=/shipping`);
   }
  return (
    cartItems.length === 0 ? (
      <>
        <Navbar/>
         <div className="empty-cart-container">
            <p className="empty-cart-message">Your cart is empty</p>
          <Link to="/products" className='viewproducts'>View Products</Link>
         </div>
      
        <Footer/>
      </>
    ) : (
      <>
        <Navbar/>
        <div className="cart-page">
          <div className="cart-items">
            <div className="cart-items-heading">Your Cart Items</div>
            <div className="cart-table">
              <div className="cart-table-header">
                <div className="header-product">Product</div>
                <div className="header-quantity">Quantity</div>
                <div className="header-total 
                        item-total-heading">Item Total</div>
                <div className="header-action">Actions</div>
              </div>
              {/* *<CartItem/> */}
              {cartItems && cartItems.map((item) => <CartItem item={item} key={item.name} />)}
            </div>
          </div>
          {/* price summary*/}
          <div className="price-summary">
            <h3 className="price-summary-heading">Price Summary</h3>
            <div className="summary-item">
              <span className="summary-label">Subtotal:</span>
              <span className="summary-value">{subTotal.toFixed(2)}/-</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Tax(18%):</span>
              <span className="summary-value">{tax.toFixed(2)}/-</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Shipping:</span>
              <span className="summary-value">{shipping.toFixed(2)}/-</span>
            </div>
            <div className="summary-total">
              <span className="summary-label">Total:</span>
              <span className="summary-value">{total.toFixed(2)}/-</span>
            </div>
            <button className='checkout-btn' onClick={handleCheckout}>Proceed to checkout</button>
          </div>
        </div>
        <Footer/>
      </>
    )
  )
}

export default Cart