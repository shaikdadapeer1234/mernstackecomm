import React, { useEffect, useState } from 'react'
import "../pageStyles/Products.css"
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import Product from '../components/Product'
import NoProducts from "../components/NoProducts" 
import { getProduct, removeErrors } from '../features/products/productSlices'
import { toast } from 'react-toastify'
import Loader from '../components/Loader'
import { useLocation, useNavigate } from 'react-router-dom'
import Pagination from '../components/Pagination'

const Products = () => {
  const { loading, error, products,resultPerPage,productCount} = useSelector((state) => state.product)
  const dispatch = useDispatch()
  const loaction = useLocation();
  const  searchParams =   new URLSearchParams(loaction.search)
  const keyword = searchParams.get("keyword")
  const pageFromUrl = parseInt(searchParams.get("page"),10) || 1
  const category = searchParams.get("category")
  const [currentPage,setCurrentPage] = useState(pageFromUrl);
  const navigate = useNavigate()
  const categories = ["laptops","fruits","mobile","glass","shirt","pant"]
  
  useEffect(() => {
    dispatch(getProduct({keyword,page:currentPage,category}))
  }, [dispatch,keyword,currentPage,category])

  useEffect(() => {
    if (error) {
      toast.error(error?.message || "Something went wrong", { position: "top-center" })
      dispatch(removeErrors())
    }
  }, [dispatch, error])
  const handleChange = (page) => {
         if(page!== currentPage){
          setCurrentPage(page);
       const newSearchParams = new URLSearchParams(loaction.search)
       if(page === 1){
          newSearchParams.delete("page")
       }else{
           newSearchParams.set("page",page)
       }
       navigate(`?${newSearchParams.toString()}`)
         }
  }
    const handleCategoryClick = (category) => {
           const newSearchParams = new URLSearchParams(loaction.search);
           newSearchParams.set("category",category);
            newSearchParams.delete("page")
            navigate(`?${newSearchParams.toString()}`)
    }
  return (
    loading ? (
      <>
        <Navbar />
        <Loader />
        <Footer />
      </>
    ) : (
      <>
        <Navbar />
        <div className="products-layout">
          <div className="filter-section">
            <h3 className='filter-heading'>CATEGORIES</h3>
            {/* Render Categories */}
            <ul>
              {
                categories.map((category)=>{
                 return   <li key={category} onClick={()=> handleCategoryClick(category)}>
                     {category}
                     
                     
                   </li>
                })
              }
            </ul>
          </div>
            
          <div className="product-section">
           {
            products.length>0?(
               <div className="products-product-container">
              {
                products && products.length > 0 ? (
                  products.map((product, index) => (
                    <Product key={index} product={product} />
                  ))
                ) : (
                  <p>No products found</p>
                )
              }
            </div>
            ):(
              <NoProducts keyword = {keyword}/>
            )
           }
           <Pagination  currentPage={currentPage}  onPageChange ={handleChange} />
          </div>
        </div>
        <Footer />
      </>
    )
  )
}

export default Products
