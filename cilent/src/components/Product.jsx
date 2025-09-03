import React, { useState } from 'react'
import "../componentStyles/Product.css";
import { Link } from 'react-router-dom';
import Rating from './Rating';

const Product = ({product}) => {
   const [rating,setRating] = useState(0);
   const handleChangeRating = (newRating) => {
         setRating(newRating)
         console.log(`Rating change to : ${newRating}`);
         
   }
    
  return (
       <Link to ={`/product/${product._id}`} className='product_id'>
         <div className='product-card'>
        <img src ={product.image[0].url} alt={product}/>
        <div className='product-details'>
            <h3 className='product-title'>{product.name}</h3>
            <p className='home-price'><strong>Price</strong>{product.price}</p>
            <div className='rating_container'>
                <Rating
             value = {product.ratings}
             onRatingChange = {handleChangeRating}
             disabled = {true}
             />
            </div>
             <span className='ProductCardSpan'>
              ({product.numOfReviews} {product.numOfReviews === 1?"Review" : "Reviews"})
             </span>
            <button className='add-to-cart'> Add to cart</button>

        </div>
        
        </div>
      
       
       </Link>
  )
}

export default Product