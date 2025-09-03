import React from 'react'
import "../componentStyles/NoProducts.css"
const NoProducts = ({keyword}) => {
  return (
    <div>
  <div className="no-product">
      <div className="no-products-icon">
         <h3 className="no-products-title">
            <p className="no-products-message">
                {
                    keyword?`we couldnt findn any products matching
                    "${keyword}". try using differnt keywords or browers our complete catlogs.`:"no products are avaiable.please check back later"
                }
            </p>
         </h3>
      </div>
  </div>

    </div>
  )
}

export default NoProducts