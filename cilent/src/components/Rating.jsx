import React, { useState } from 'react';
import "../componentStyles/rating.css"

const Rating = ({ value,onRatingChange,disabled}) => {
  const [hoveredRating,setHoveredRating] = useState(0);
  const [selectedRating,setSelectedRating]  = useState(value || 0);
  // Handle start hover
  const handleMouseEnter = (rating)=> {
            if(!disabled){
               setHoveredRating(rating);
            }
  }
  // Mouse Leave
      const handleMouseLeave = ()=> {
               if(!disabled){
               setHoveredRating(0);
            }
  }
  // handlr click
  const handleClick  = (rating) => {
       if(!disabled){
        setSelectedRating(rating)
       
        if(onRatingChange){
          onRatingChange(rating)
        }
      }
  }
  // Function to  genereate the star based on the selection rating
   const generateStar = () => {
      const stars = [];
        for(let i = 1;i<=5;i++){
             let isFilled = i<=(hoveredRating || selectedRating);
             stars.push(
              <span className={`star ${isFilled? "filled" : "empty"}`}
              onMouseEnter={()=> handleMouseEnter(i)}
              onMouseLeave={handleMouseLeave}
              onClick={()=>handleClick(i)}
              style={{pointerEvents:disabled?"none":"auto"}}>⭐</span>
             )
        }
        return stars;
   }
  return (
    <div>
        <div className="rating">
           {generateStar()}
        </div>
    </div>
  )
}

export default Rating