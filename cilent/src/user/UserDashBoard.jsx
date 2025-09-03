import React, { useState } from 'react';
import "../UserStyles/UserDashboard.css";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, removeErrors } from '../features/products/userSlice';
import { toast } from "react-toastify";

const UserDashBoard = ({ user }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleMenu = () => setMenuVisible(!menuVisible);

  const orders = () => navigate("/orders/user");
  const profile = () => {
    setMenuVisible(false)
    navigate("/profile")
  }
  const dashboard = () => navigate("/admin/dashboard");
  const myCart = () => {  navigate("/cart") }
  const logoutUser = () => {
    dispatch(logout())
      .unwrap()
      .then(() => {
        toast.success("Logout successfully");
        dispatch(removeErrors());
        navigate('/login');
      })
      .catch((error) => {
        toast.error(error?.message || "Logout failed", { position: 'top-center' });
      });
  };

  const options = [
    { name: "Orders", funName: orders },
    { name: "Account", funName: profile },
    { name: `Cart(${cartItems.length})`, funName: myCart },
    { name: "Logout", funName: logoutUser }
  ];

  if (user?.role === "admin") {
    options.unshift({ name: 'Admin Dashboard', funName: dashboard });
  }

  return (
    <div>
      <div className="dashboard-container">
        <div className="profile-header" onClick={toggleMenu}>
          <img src={user?.avatar?.url || "./images/profile.png"} alt="profile" className="profile-avatar" />
          <span className="profile-name">{user?.name || "User"}</span>
        </div>

        {menuVisible && (
          <div className="menu-options">
            {options.map((item) => (
              <button key={item.name} className="menu-option-btn" onClick={item.funName}>
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashBoard;
