import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios"


   export const getProduct = createAsyncThunk('products/getAllProducts',async({keyword,page=1,category},{rejectWithValue})=>{
         try {
            let link = '/api/v1/products?page='+page
            if(category){
                 link+=`&category=${category}`
            }
              if(keyword){
                 link+=`&keyword=${keyword}`
            }
            // const link = keyword?`/api/v1/products?keyword=${encodeURIComponent(keyword)}&page=${page}` :  `/api/v1/products?page=${page}`
            const {data} = await axios.get(link)
            console.log("respnse",data);
            return data
         } catch (error) {
             return rejectWithValue(error.response?.data || "an error occured")
         }
   })
   // geting the single products 
   export const getProductDetails = createAsyncThunk('products/getProductDetails',async(id,{rejectWithValue})=>{
         try {
             const link = `/api/v1/products/${id}`;
            const{data} = await axios.get(link)
            return data;
         } catch (error) {
               return rejectWithValue(error.response?.data || "an error occured")
         
         }
   })
const productSlice = createSlice({
    name:"product",
    initialState:{
        products:[],
        productCount : 0,
        loading:false,
        error:null,
        product:null,
       resultPerPage:4,
        totalPages:0

        
    },
    reducers:{
        removeErrors:(state)=> {
             state.error = null
        }
    },
    extraReducers:(builder)=>{
           builder.addCase(getProduct.pending,(state)=>{
              state.loading = true;
              state.error = null
           })
           .addCase(getProduct.fulfilled,(state,action)=> {
               console.log("fulfilled the product",action.payload);
               state.loading = false;
               state.error = null;
               state.products = action.payload.products;
               state.productCount = action.payload.productCount
                state.resultPerPage = action.payload.resultPerPage;
               state.totalPages = action.payload.totalPages;
                })
                .addCase(getProduct.rejected,(state,action)=> {
                       state.loading = false;
              state.error = action.payload || "something went wrong"
                })
          builder.addCase(getProductDetails.pending,(state)=>{
              state.loading = true;
              state.error = null
           })
             .addCase(getProductDetails.fulfilled,(state,action)=> {
               console.log("get the product details",action.payload);
               state.loading = false;
               state.error = null;
               state.product = action.payload.product;
             
                })
                  .addCase(getProductDetails.rejected,(state,action)=> {
                       state.loading = false;
                       state.error = action.payload || "something went wrong"
                })
    }
})

export const{removeErrors} = productSlice.actions;
export default  productSlice.reducer;