import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { addItemsToCart, removeError, removeItemFromCart } from '../features/cart/cartSlice';
import Product from '../components/Product';

const CartItem = ({ item }) => {
   // console.log(item);
   const[quantity,setQuantity]  = useState(item.quantity);

   const{success,loading,error,message,cartItems} = useSelector((state) => state.cart);
   const dispatch = useDispatch();

    const quantityDecrease = () => {
       if(quantity <= 1){
            toast.error("cant go more than that", { position: "top-center" });
            return;
        
    }
    setQuantity((prevQuanity) => 
            prevQuanity - 1
        )
      }
      const quantityIncrease = () => {
         if(item.stock <= quantity){
              toast.error("Product is out of stock", { position: "top-center" });
              return;
            
         }
           setQuantity((prevQuanity) => 
              prevQuanity +1
           )
      }
    const handleUpdate = () => {
          if(quantity !== item.quantity){
               dispatch(addItemsToCart({id:item.product, quantity}))
          }
    }
    const handleRemove = () => {
        if(loading) return;
          dispatch(removeItemFromCart(item.product))
            toast.success("Item removed from cart successfully!", { position: "top-center" });
    }
     useEffect(()=> { 
                  if(error){
                    toast.error(error.message,{postion:"top-center"})
                    dispatch(removeError())
                  }
                  
            },[dispatch,error])
    useEffect(()=> {
                 if(success){
                   toast.success(message,{postion:"top-center"})
                   dispatch(removeError())
                 }
           },[dispatch,success,message])

  return (
          <>
         
              <div className="cart-item">
                <div className="item-info">
                  <img src={item.image} alt={item.name} className='item-image' />
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-qunatity"><strong>Price:</strong>{item.price.toFixed(2)}/-</p>
                    <p className="item-quantity"><strong>Quantity:</strong>{item.quantity}</p>
                  </div>
                </div>
                <div className="quantity-controls">
                  <button className="quantity-button decrease-btn" onClick={quantityDecrease} disabled={loading}>-</button>
                  <input type="number" className="quantity-input" readOnly min="1" value={quantity} />
                  <button className="quantity-button increase-btn" onClick={quantityIncrease} disabled={loading}>+</button>
                </div>
                <div className="item-total">
                  <span className='item-total-price'>{(item.price * item.quantity).toFixed(2)}/-</span>
                </div>
                <div className="item-actions">
                  <button className="update-item-btn" onClick={handleUpdate} disabled={loading || quantity === item.quantity}>{loading ? "Updating..." : "Update"}</button>
                  <button className="remove-item-btn" disabled={loading} onClick={handleRemove}>Remove</button>
                </div>
              </div>
            
          
        </>
  )
}

export default CartItem