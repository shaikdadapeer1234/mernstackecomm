import React, { useState } from 'react'
import '../UserStyles/Form.css'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { removeErrors, resetPassword } from '../features/products/userSlice';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
const ResetPasswordUpdate = () => {
      const{success,loading,error} = useSelector(state => state.user); 
      const dispatch = useDispatch();
      const navigate = useNavigate();
      const[password,setPassword] = useState("")
        const[confirmPassword,setConfirmPassword] = useState("")
          const {token} = useParams();
    const resetPasswordSubmit = () => {
         e.preventdefault();
         const data = {
            password,
            confirmPassword,

         }
       dispatch(resetPassword({token, userData:data}));
              useEffect(() => {
                 if (error) {
                   toast.error(error, { position: "top-center" });
                   dispatch(removeErrors());
                 }
               }, [dispatch,error]);
                  useEffect(()=> {
                                    if(success){
                                      toast.success("password reset successfully",{postion:"top-center"})
                                      dispatch(removeSuccess())
                                      navigate("/login")
                                    }
                              },[dispatch,success])
    }
  return (
      <>
      <div className="container form-container">
    <div className="form-content">
    <form className="form" onSubmit={resetPasswordSubmit}>
        <h2>Reset Password</h2>
        <div className="input-group">
        <input
            type="password"

            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            name="password"
            placeholder='Password'

        />
        <div className="input-group">
            <input
            type="password"
                value={confirmPassword}
            onChange={(e)=>setConfirmPassword(e.target.value)}

            name="ConfirmPassword"
            placeholder='confirm Password'

            />
        </div>
    
       



        </div>


        <button className="authBtn">Reset Password</button>
    </form>
    </div>
</div>
      </>
  )
}

export default ResetPasswordUpdate