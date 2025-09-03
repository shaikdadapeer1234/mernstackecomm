import React, { useEffect, useState } from 'react'
import "../UserStyles/Form.css"
import Footer from '../components/Footer'
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from 'react-router-dom';
import { removeErrors, removeSuccess, updatePassword } from '../features/products/userSlice';
import { toast } from 'react-toastify';
const PasswordUpdate = () => {
  const {success,loading,error} = useSelector(state => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const[oldPassword,setOldPassword] = useState("")
    const[newPassword,setNewPassword] = useState("")
      const[confirmPassword,setConfirmPassword] = useState("")
  const updatePasswordSubmit = (e) => {
           e.preventDefault()
       const      myForm = new FormData();
           myForm.set("oldPassword",oldPassword)
              myForm.set("newPassword",newPassword)
                  myForm.set("confirmPassword",confirmPassword)
                 dispatch(updatePassword(myForm));

  }
  
      useEffect(() => {
         if (error) {
           toast.error(error, { position: "top-center" });
           dispatch(removeErrors());
         }
       }, [dispatch,error]);
           useEffect(()=> {
                     if(success){
                       toast.success("password updated successfully",{postion:"top-center"})
                       dispatch(removeSuccess())
                       navigate("/profile")
                     }
               },[dispatch,success])
        
  return (
      <>
      {
        loading?(<Loader/>):(
          <>
     <div className="container update-container">
      <div className="form-content">
        <form className="form" onSubmit={updatePasswordSubmit}>
          <h2>Update Password</h2>
          <div className="input-group">
            <input
              type="password"

              value={oldPassword}
              onChange={(e)=>setOldPassword(e.target.value)}
              name="oldPassword"
              placeholder='old Password'

            />
            <div className="input-group">
              <input
                type="password"
                 value={newPassword}
              onChange={(e)=>setNewPassword(e.target.value)}

                name="newPassword"
                placeholder='new Password'

              />
            </div>
        
            <div className="input-group">
              <input
                type="password"
               value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}

                name="confirmPassword"
                placeholder='confirm Password'

              />
            </div>



          </div>


          <button className="authBtn">Update Password</button>
        </form>
      </div>
    </div>
      <Footer/>
    </>
        )
      }
      </>
  )
}

export default PasswordUpdate