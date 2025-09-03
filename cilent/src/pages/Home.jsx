import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import "../pageStyles/Home.css"
import ImageSlider from '../components/ImageSlider'
import Product from '../components/Product'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct, removeErrors } from '../features/products/productSlices'
import Loader from '../components/Loader'
import { toast } from 'react-toastify'


function Home() {
 const {
  products = [],
  productCount = 0,
  loading = false,
  error = null
} = useSelector((state) => state.product || {});

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getProduct({keyword:""}));
  }, [dispatch])
  useEffect(()=> {
        if(error){
          toast.error(error.message,{postion:"top-center"})
          dispatch(removeErrors())
        }
  },[dispatch,error])
  return (
    <>
   {
  loading ? (
    <Loader />
  ) : (
    <>
      <Navbar />
      <ImageSlider />
      <div className='home-container'>
        <h2 className='home-heading'>Trending Now</h2>
        <div className='home-product-container'>
          {products?.length > 0 &&
            products.map((product, index) => (
              <Product product={product} key={index} />
            ))}
        </div>
        <div className="rating-container">
          {/* Ratings can go here */}
        </div>
      </div>
      <Footer />
    </>
  )
}

     
    </>


  )
}

export default Home