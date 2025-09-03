import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

//register api
export const register = createAsyncThunk("user/register",async(userData,{rejectWithValue})=> {
       try {
        const config = {
            headers:{
                 'Content-Type':"multipart/form-data"
            }
          
        }
         const{data}=  await axios.post("/api/v1/register",userData,config)
         console.log("register");
         return data;
         
       } catch (error) {
         return rejectWithValue(error.response?.data || "register failed please try later")
       }
})
//login api
export const login = createAsyncThunk("user/login",async({email,password},{rejectWithValue})=> {
       try {
        const config = {
            headers:{
                 'Content-Type':"application/json"
            }
          
        }
         const{data}=  await axios.post("/api/v1/login",{email,password},config)
         console.log("login",data);
         return data;
         
       } catch (error) {
         return rejectWithValue(error.response?.data || "login failed please try later")
       }
})

export const loadUser = createAsyncThunk('user/loadUser',async(_,{rejectWithValue})=> {
          try {
                const {data} = await axios.get("/api/v1/profile")
                return data
          } catch (error) {
                return rejectWithValue(error.response?.data || "login failed please try later")
          }
})
//logout api
export const logout = createAsyncThunk('user/logout',async(_,{rejectWithValue})=> {
          try {
                const {data} = await axios.post("/api/v1/logout",{withCredentials:true})
                return data
          } catch (error) {
                return rejectWithValue(error.response?.data || "logout failed")
          }
})
// update user profile api
export const updateProfile = createAsyncThunk('user/updateProfile',async(userData,{rejectWithValue})=> {
          try {
               const config = {
                     headers:{
                 'Content-Type':"multipart/form-data"
            
                     }
                    }
                const {data} = await axios.put("/api/v1/update/profile",userData,config)
                return data
          } catch (error) {
                return rejectWithValue(error.response?.data || {message:"Profile update failed"})
          }
})
//update password 
export const  updatePassword = createAsyncThunk('user/updatePassword',async(userData,{rejectWithValue})=> {
          try {
               const config = {
                     headers:{
                 'Content-Type':"application/json"}
                  
                 
                    }
                const {data} = await axios.put("/api/v1/password/update",userData,config)
                return data
          } catch (error) {
                return rejectWithValue(error.response?.data || "Password update failed")
          }
})
// forgot password
export const  forgotPassword = createAsyncThunk('user/forgotPassword',async(email,{rejectWithValue})=> {
          try {
               const config = {
                     headers:{
                 'Content-Type':"application/json"}
                  
                 
                    }
                const {data} = await axios.post("/api/v1/password/forgot",email,config)
                return data
          } catch (error) {
            return rejectWithValue(error.response?.data || {message:"email send failed"})
          }
})
// reset password
 export const  resetPassword = createAsyncThunk('user/resetPassword',async({token,userData} ,{rejectWithValue})=> {
          try {
               const config = {
                     headers:{
                 'Content-Type':"application/json"}
                  
                 
                    }
                const {data} = await axios.post(`/api/v1//reset/${token}`,userData,config)
                return data
          } catch (error) {
            return rejectWithValue(error.response?.data || {message:"email send failed"})
          }
})
const userSlice = createSlice({
    name:"user",
    initialState:{
        user:null,
        loading:false,
        error:null,
        success:false,
        isAuthenticated:false,
        message:null

    },
    reducers:{
         removeErrors:(state)=> {
             state.error = null
        },
        removeSuccess:(state)=> {
             state.success = null
        }
    },
    extraReducers:(builder)=> {
         builder.addCase(register.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(register.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
                 state.success = action.payload.success
                 state.user  = action.payload?.user || null
                 state.isAuthenticated = Boolean(action.payload?.user)

         })
         .addCase(register.rejected,(state,action)=> {
               state.loading = false,
               state.error = action.payload?.message || "resgister failed please try later"
              state.user = null,
              state.isAuthenticated = false
         })
        builder.addCase(login.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(login.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
                 state.success = action.payload.success
                 state.user  = action.payload?.user || null
                 state.isAuthenticated = Boolean(action.payload?.user)
                 console.log(state.user);
                 
         })
         .addCase(login.rejected,(state,action)=> {
               state.loading = false,
               state.error = action.payload?.message || "resgister failed please try later"
              state.user = null,
              state.isAuthenticated = false
         })
   builder.addCase(loadUser.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(loadUser.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
                 state.success = action.payload.success
                 state.user  = action.payload?.user || null
                 state.isAuthenticated = Boolean(action.payload?.user)
               
                 
         })
         .addCase(loadUser.rejected,(state,action)=> {
               state.loading = false,
               state.error = action.payload?.message || "resgister failed please try later"
              state.user = null,
              state.isAuthenticated = false
         })
  builder.addCase(logout.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(logout.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
               
                 state.user  =  null
                 state.isAuthenticated = false
               
                 
         })
         .addCase(logout.rejected,(state,action)=> {
               state.loading = false,
               state.error = action.payload?.message || "resgister failed please try later"
              state.user = null,
              state.isAuthenticated = false
         })
           builder.addCase(updateProfile.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(updateProfile.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
               
                 state.user  =  action.payload?.user || null
                   state.message  =  action.payload?.message
                     state.success  =  action.payload?.success
               
                 
         })
         .addCase(updateProfile.rejected,(state,action)=> {
               state.loading = false,
               state.error = action.payload?.message || "profile is not update"
              state.user = null,
              state.isAuthenticated = false
         })
      builder.addCase(updatePassword.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(updatePassword.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
                 state.success  =  action.payload?.success
               state.isAuthenticated = true; // ✅ force user stay logged in
             
         })
         .addCase(updatePassword.rejected,(state,action)=> {
    state.loading = false;
    state.error = action.payload?.error || "Password update failed";
})
//forgot password
builder.addCase(forgotPassword.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(forgotPassword.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
                 state.success  =  action.payload?.success
                 state.message  =  action.payload?.message

           
         })
         .addCase(forgotPassword.rejected,(state,action)=> {
    state.loading = false;
    state.error = action.payload?.message || "email send failed";
})
//reset password
builder.addCase(resetPassword.pending,(state)=> {
                state.loading = true,
                state.error = null
         })
         .addCase(resetPassword.fulfilled,(state,action)=> {
                 state.loading = false,
                 state.error = null,
                 state.success  =  action.payload?.success
                  state.user  =  null,
                  state.isAuthenticated = false; // ✅ force user to logout after password reset
           
         })
         .addCase(resetPassword.rejected,(state,action)=> {
    state.loading = false;
    state.error = action.payload?.message || "email send failed";
})




    }
})







export const{removeErrors,removeSuccess} = userSlice.actions;
export default  userSlice.reducer;