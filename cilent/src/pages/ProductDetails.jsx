import React, { useEffect, useState } from 'react'
import "../pageStyles/ProductDetails.css"
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Rating from '../components/Rating'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getProductDetails, removeErrors } from '../features/products/productSlices'
import { toast } from 'react-toastify'
import Loader from '../components/Loader'
import { addItemsToCart } from '../features/cart/cartSlice'

const ProductDetails = () => {
      const [userRating,setUserRating] = useState(0);
      const [quantity,setQuantity] = useState(1);
       const handleChangeRating = (newRating) => {
             setUserRating(newRating)
             console.log(`Rating change to : ${newRating}`);
             
       }
      const {loading,error,product}= useSelector((state)=> state.product)
      const {loading: cartLoading, error: cartError, success,message,cartItems} = useSelector((state)=> state.cart)
       console.log(cartItems);
       
      const dispatch = useDispatch();
      const {id}  = useParams();
      const handleAddToCart = () => {
           dispatch(addItemsToCart({id,quantity}))
      }
      useEffect(()=> {
           if(id){
               dispatch(getProductDetails(id))
           }
           return ()=> {
             dispatch(removeErrors())
           }
      },[dispatch,id])
       useEffect(()=> {
              if(error){
                toast.error(error.message,{postion:"top-center"})
                dispatch(removeErrors())
              }
               if(cartError){
                toast.error(cartError.message,{postion:"top-center"})
                dispatch(removeErrors())
              }
        },[dispatch,error,cartError])
         useEffect(()=> {
              if(success){
                toast.success(message,{postion:"top-center"})
                dispatch(removeErrors())
              }
        },[dispatch,success,message])
       if (loading) {
  return (
    <>
      <Navbar />
      <Loader />
      <Footer />
    </>
  );
}

if (error || !product) {
  return (
    <>
      <Navbar />
      <div className="error-container">
        <h2>Something went wrong or product not found.</h2>
      </div>
      <Footer />
    </>
  );
}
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
   if(product.stock <= quantity){
        toast.error("Product is out of stock", { position: "top-center" });
        return;
      
   }
     setQuantity((prevQuanity) => 
        prevQuanity +1
     )
}

       
  return (
    <>
     <Navbar/>
     <div className='product-details-container'>
      <div className='product-detail-container'>
            <div className="product-image-container">
                <img  src={product.image?.[0]?.url?.replace('./','/') || '/default.jpg'} alt={product.name} className='product-detail-image'/>
            </div>
            <div className='product-info'>
                <h2>{product.name}</h2>
                <p className="product-description">
                    {product.description}
                </p>
                <p className="product-price">{product.price}</p>
                <div className="product-rating">
                    <Rating
                    value={product.rating}
                    disabled={true}/>
                    <span className="productCartspan">({product.numOfReviews}  {product.numOfReviews.length === 1 || 0 ? "Review" : "Reviews"})</span>
                </div>
                <div className="stock-status">
                     <span className={product.stock>0? `in-stock` : "out-of-stock"}>
                       {product.stock>0 ?`in-stock (${product.stock} available)`: "Out of Stock"}
                     </span>
                </div>
                 { product.stock>0 && 
                    <>
                     <div className="quantity-controls">
                    <span className="quantity-label"> Quantity:</span>
                        <button className="quantity-button" onClick={quantityDecrease}>
                            -
                        </button>
                        <input type="text" value={quantity}
                        className='quantity-value' readOnly/>
                     <button className="quantity-button" onClick={quantityIncrease}>
                            +
                        </button>
                </div>
                    </>
                 }
                <button className='add-to-cart-btn' onClick ={handleAddToCart} disabled={cartLoading}>{cartLoading?"Loading...":"Add to cart"}</button>
                <form className='review-form'>
                    <h3>Write a review </h3>
                    <Rating 
                    value={0}
                     disabled={false}
                      onRatingChange = {handleChangeRating}/>
                    <textarea className='review-input'placeholder='write the review'  />
                    <button className="submit-review-btn">
                        submit review
                    </button>
                </form>
            </div>
     </div>
     <div className="review-container">
         <h3>
            Customer review
         </h3>
         {product.reviews && product.reviews.length>0 ? ( <div className="review-section">
            {
                product.reviews.map((review,index)=>(
                     <div className="review-item" key = {index}>
                <div className="review-header">
                    <Rating value={review.rating} disabled={true}/>
                </div>
                <p className="review-comment">{review.comment}</p>
                <p className="review-name">{review.name}</p>
            </div>
                ))
            }
         </div>):(
             <p className="no-reviews">
                No reviews yet be the first to review this products 
             </p>
         )}
     </div>
    
     </div>
     <Footer/>
    </>
  )
}

export default ProductDetails