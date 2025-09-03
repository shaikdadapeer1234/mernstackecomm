import React, { useEffect } from 'react';
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductDetails from './pages/ProductDetails';
import Products from './pages/Products';
import Register from './user/Register';
import Login from './user/Login';
import { useDispatch, useSelector } from 'react-redux';
import { loadUser } from './features/products/userSlice';
import UserDashBoard from './user/UserDashBoard';
import Profile from './user/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import UpdateProfile from './user/UpdateProfile';
import PasswordUpdate from './user/PasswordUpdate';
import ResetPassword from './user/ResetPassword';
import ResetPasswordUpdate from './user/ResetPasswordUpdate';
import Cart from './Cart/Cart';
import Shipping from './Cart/Shipping';
import OrderConfirm from './Cart/OrderConfirm';

function App() {
  const {isAuthenticated,user} = useSelector(state => state.user)
  const dispatch = useDispatch();
  useEffect(()=> {
      if(isAuthenticated){
         dispatch(loadUser())
      }
  },[dispatch])
  console.log(isAuthenticated,user);
  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/product/:id" element={<ProductDetails/>} />
         <Route path="/products" element={<Products/>} />
           <Route path="/products/:keyword" element={<Products/>} />
              <Route path="/register" element={<Register/>} />
                <Route path="/login" element={<Login/>} />
                  <Route path="/profile"element={<ProtectedRoute element={<Profile/>}/>}  />
                  
                  <Route path="/update/profile" element={<ProtectedRoute element={<UpdateProfile/>}/>} />
                   <Route path="/password/update" element={<ProtectedRoute element={<PasswordUpdate/>}/>} />
              
                       <Route path="/password/forgot" element={<ResetPassword/>}/>
                       <Route path="/reset/:token" element={<ResetPasswordUpdate/>}/>
                        <Route path="/cart" element={<Cart/>}/>
                           <Route path="/shipping" element={<Shipping/>}/>
                            <Route path="/order/confirm" element={<ProtectedRoute element={<OrderConfirm/>}/>} />
      </Routes>
    
        {isAuthenticated && <UserDashBoard user={user}/>}
    </Router>
  
  );
}

export default App;
