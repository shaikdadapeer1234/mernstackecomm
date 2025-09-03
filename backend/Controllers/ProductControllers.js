
import Product from "../models/productSchema.js"
import HandleError from "../utils/handleError.js"
import handleAsync from "../middleWare/handleAsync.js"
import APIFunctionality from "../utils/apiFunctionality.js"
//1 get all products
export const getAllProducts = handleAsync(async(req, res,next) => {

    const resultPerPage = 4;
    const apiFeatures =  new APIFunctionality(Product.find(),req.query)
    .search().filter();


    //getting filter query before pagination
    const filteredQuery =  apiFeatures.query.clone();
    //console.log(filteredQuery);
    
    const productCount  =  await filteredQuery.countDocuments();
   //calculate total pages based on the filter count
   const totalPages =   Math.ceil(productCount/resultPerPage);
   const page  = Number(req.query.page) || 1;
   if(page>totalPages && productCount >0 ){
    return next(new HandleError("Page not found",404));
   }

//  console.log(totalPages);
// Apply the pagination 
    apiFeatures.pagination(resultPerPage);
    
    const product =  await apiFeatures.query;
    if(!product || product.length === 0){
         return next(new HandleError("No products found", 404));
    }

  

        

     res.status(200).json({
        success:true,
       products: product,
        productCount,
        totalPages,
        resultPerPage,
        currentPage: page,

    })
})


//2 createing the api of the products
export const createProducts = handleAsync(async(req,res,next) => {
    req.body.user  = req.user.id;
    console.log(req.user);
    
    try {
          const product  =    await Product.create(req.body)
      res.status(201).json({
        success:true,
        product
      })
    }

     catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
})
//3 update the products


export const updateProduct = handleAsync(async(req,res,next) => {
  let product = await Product.findById(req.params.id);
  if(!product){
    return next(new HandleError("Product not found", 404));
    }
    //if product found then update the product
  product= await Product.findByIdAndUpdate(req.params.id,req.body,{
      new:true,
      runValidators:true,
  })
    res.status(201).json({
        success:true,
        product
    })

})

// 4 delete the product

export const deleteProduct =handleAsync(async(req,res,next)=> {
      let product = await Product.findByIdAndDelete(req.params.id);
      if(!product){
         return   next(new HandleError("product not found",500));
         }
         res.status(201).json({
            success:true,
            message:"Product deleted successfully"
         })       
})
// 5 get product details by id
export const getSingleproduct = handleAsync(async(req,res,next) => {
    const product = await Product.findById(req.params.id);
    if(!product){
        return  next(new HandleError("product not found",404));
    }
    res.status(201).json({
        success:true,
        product
    })
})
//creating and updating reviews
export const createProductReview = handleAsync(async(req,res,next) => {
 const {rating,comment,productId} = req.body;
    const review = {
        user: req.user._id,
        name: req.user.name,
       
        rating: Number(rating),
        comment
    }
    const product = await Product.findById(productId);
    console.log(product);
    const reviewExists = product.reviews.find(review => review.user.toString() === req.user.id.toString())
    if(reviewExists){
        product.reviews.forEach(review => {
           if(review.user.toString() === req.user.id.toString()){
            review.rating = rating;
            review.comment = comment;
           }
        })
        
        
    }else{
        product.reviews.push(review);
      
    }
    
    product.numOfReviews = product.reviews.length;
    let avg = 0;
    product.reviews.forEach(review => {
         avg+= review.rating;
    })
    product.rating = product.reviews.length>0?avg/product.reviews.length:0;
   
   await product.save({validateBeforeSave: false});
   res.status(200).json({
        success:true,
        message:"Review added successfully",
        product
    })

})
// getting all the reviews 
  export const getProductReviews = handleAsync(async(req,res,next) => {
      const product = await Product.findById(req.params.id);
        if(!product){
            return next(new HandleError("Product not found",404));
        }
        res.status(200).json({
            success:true,
            reviews: product.reviews
        })
  })
  // deleting reviews
  export const deleteReview =  handleAsync(async(req,res,next) => {
     const product = await Product.findById(req.query.productId)
       if(!product){
          return  next(new HandleError("Product not found",404));
        } 
       const reviews = product.reviews.filter(review => review._id.toString()
       !== req.query.id.toString())
      let sum = 0;
       reviews.forEach( review =>{
            sum+= review.rating
       })
        
       const ratings = reviews.length> 0 ? sum/reviews.length : 0;
       const  numOfReviews = reviews.length;
       await Product.findByIdAndUpdate(req.query.productId,{
           reviews,
           ratings,
           numOfReviews
       },{
        new:true,
       runValidators:true
       })
       res.status(200).json({
            success:true,
            message:"deleted successfully"
       })

       })
       
    
         
  
  // admin get all the products 
export const getAdminProducts = handleAsync(async(req,res,next) => {
    const products = await Product.find();
    res.status(200).json({
        success:true,
        products
    })
})