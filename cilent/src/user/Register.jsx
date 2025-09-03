import React, { useEffect, useState } from 'react';
import "../UserStyles/Form.css";
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useSelector, useDispatch } from "react-redux";
import { register, removeErrors, removeSuccess } from "../features/products/userSlice";

const Register = () => {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [avatar, setAvatar] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("./images/avatar.webp");

  const { name, email, password } = user;
  const { success, loading, error } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const registerDataChange = (e) => {
    if (e.target.name === "avatar") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatarPreview(reader.result);
          setAvatar(reader.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    } else {
      setUser({ ...user, [e.target.name]: e.target.value });
    }
  };

  const registerSubmit = (e) => {
    e.preventDefault();

    if (!name || !password || !email) {
      toast.error("Please fill all the fields");
      return;
    }

    const myForm = new FormData();
    myForm.set('name', name);
    myForm.set('email', email);
    myForm.set('password', password);
    myForm.set('avatar', avatar);

    dispatch(register(myForm));
  };

  // ✅ Yeh top-level pe rakha
  useEffect(() => {
    if (error) {
      toast.error(error, { position: "top-center" });
      dispatch(removeErrors());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if(success) {
      toast.success("Register successful", { position: "top-center", autoClose: 3000 });
      dispatch(removeSuccess());
      navigate("/login");
    }
  }, [success, dispatch, navigate]);

  return (
    <div className="form-container container">
      <div className="form-content">
        <form className="form" onSubmit={registerSubmit} encType="multipart/form-data">
          <h2>Sign up</h2>
          <div className="input-group">
            <input type="text" placeholder='UserName' name="name" value={name} onChange={registerDataChange} />
          </div>
          <div className="input-group">
            <input type="email" placeholder='Email' name="email" value={email} onChange={registerDataChange} />
          </div>
          <div className="input-group">
            <input type="password" placeholder='Password' name="password" value={password} onChange={registerDataChange} />
          </div>
          <div className="input-group avatar-group">
            <input type="file" name="avatar" className='file-input' accept='image/*' onChange={registerDataChange} />
            <img src={avatarPreview} alt="avatar" className='avatar' />
          </div>
          <button className="authBtn" disabled={loading}>Sign-Up</button>
          <p className="form-links">
            Already have an account? <Link to ="/login">Sign in here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
