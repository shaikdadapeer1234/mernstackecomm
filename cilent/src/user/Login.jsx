import React, { useEffect, useState } from 'react'
import "../UserStyles/Form.css";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { login, removeErrors, removeSuccess } from "../features/products/userSlice";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
const Login = () => {
     const[loginEmail,setLoginEmail] = useState("");
     const[loginPassword,setLoginPassword] = useState("");
     const {loading,error,success,isAuthenticated} = useSelector(state => state.user)
     const dispatch = useDispatch();
     const navigate = useNavigate();
     const location = useLocation();

     const redirect = new URLSearchParams(location.search).get("redirect") || "/";
     const handleSignIn = (e) => {
        e.preventDefault();
         console.log("helo");
        dispatch(login({email:loginEmail,password:loginPassword}))
     }
     useEffect(() => {
         if (error) {
           toast.error(error, { position: "top-center" });
           dispatch(removeErrors());
         }
       }, [error, dispatch]);
       useEffect(()=> {
            if(isAuthenticated){
                navigate(redirect)
            }
       },[isAuthenticated])
       useEffect(()=> {
            if(success){
                 toast.success("Login Successfully",{ position: "top-center" })
                 dispatch(removeSuccess())
            }
       },[dispatch,success])
  return (
   <div className="form-container container">
     <div className="form-content">
        <form className="form" onSubmit={handleSignIn}>
            <div className="input-group">
                <input type="email" placeholder='Email' value={loginEmail} onChange={(e)=>setLoginEmail(e.target.value)} />
            </div>
              <div className="input-group">
                <input type="password" placeholder='password' value={loginPassword}  onChange={(e)=>setLoginPassword(e.target.value)}/>
            </div>
            <button className="authBtn">Sign In</button>
            <p className="form-links">Forgot your password?<Link to="/password/forgot">Reset Here</Link></p>
             <p className="form-links">DOnt have account?<Link to="/register">Sign Up</Link></p>
        </form>
     </div>
   </div>
  )
}

export default Login