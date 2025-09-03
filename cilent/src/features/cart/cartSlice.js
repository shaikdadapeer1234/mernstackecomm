import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

//Add items 
export const addItemsToCart= createAsyncThunk("cart/addItemsToCart",async({id,quantity},{rejectWithValue})=> {
       try {
           const {data}  = await axios.get(`/api/v1/products/${id}`)
               console.log("Product added to cart:", data);
               return{
                  product:data.product._id,
                  name:data.product.name,
                  price:data.product.price,
                  image:data.product.image[0].url,
                  stock:data.product.stock,
                  quantity
               }
       } catch (error) {
         return rejectWithValue(error.response?.data || "An error occurred while adding items to the cart.")
       }
})

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: JSON.parse(localStorage.getItem("cartItems")) || [],
        loading:false,
        error: null,
        success: false,
        message:null,
        removingId:null,
        shippingInfo:JSON.parse(localStorage.getItem("shippingInfo")) ||{}
    },
    reducers: {
        removeError: (state) => {
            state.error = null;
         
        },
        removeMessage: (state) => {
            state.message = null;
        },
        removeItemFromCart: (state,action) => {
              state.removingId = action.payload;
               state.cartItems = state.cartItems.filter((item) => item.product !== action.payload); 
                 localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
                 state.removingId = null;

        },
        saveShippingInfo:(state,action) => {
              state.shippingInfo = action.payload;
              localStorage.setItem("shippingInfo", JSON.stringify(state.shippingInfo))
        }
    },
      extraReducers: (builder)=> {
          builder
          .addCase(addItemsToCart.pending,(state)=> {
             state.loading = true;
                state.error = null;
          })
            .addCase(addItemsToCart.fulfilled,(state,action)=> {
                const   item= action.payload; // return in api data will be here yaad rahklo 
                 console.log(item)
              
                   state.loading = false
                   state.error = null
                   const exisitingItem = state.cartItems.find((i)=> i.product === item.product)
                   if(exisitingItem){
                      exisitingItem.quantity = item.quantity
                      state.message = `updated the ${item.name} quantity in cart successfully!`
                   }else{
                      state.cartItems.push(item)
                      state.message = `${item.name} added to cart successfully!`
                   }
                   state.success = true
                   localStorage.setItem("cartItems", JSON.stringify(state.cartItems))


            })
            .addCase(addItemsToCart.rejected,(state,action)=> {
                state.loading = false;
                state.error = action.payload?.message || "Failed to add item to cart";
            })         
      } 
    
      
}) 

export const {removeError, removeMessage,removeItemFromCart,saveShippingInfo} = cartSlice.actions;
export default cartSlice.reducer;