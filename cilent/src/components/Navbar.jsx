import React, { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'
import SearchIcon from "@mui/icons-material/search"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"
import PersonAddIcon from "@mui/icons-material/PersonAdd"
import CloseIcon from  "@mui/icons-material/Close"
import MenuIcon from "@mui/icons-material/Menu"
import "../componentStyles/Navbar.css"
import "../pageStyles/Search.css"
import {useSelector} from "react-redux"
import UserDashBoard from '../user/UserDashBoard'
import CartItem from '../Cart/CartItem'

function Navbar() {
    const[isOpenMenu,setIsOpenMenu] = useState(false);
    const[isSearchOpen,setIsSearchOpen] = useState(false);
    const[searchQuery,setSearchQuery] = useState("")
    const { isAuthenticated, user } = useSelector((state) => state.user);
    const {cartItems} = useSelector((state) => state.cart)
    const toggleSearch = () =>{
      setIsSearchOpen(!isSearchOpen)
    } 

     
    
    const toogle = () =>{
          setIsOpenMenu(!isOpenMenu);
    }
   
    const navigate = useNavigate();
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if(searchQuery.trim()){
           navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`)
        }else{
             navigate('/products')
        }
        setSearchQuery("")
    }
  return (
    <nav className='navbar'>
        <div className='navbar-container'>
            <div className='navbar-logo'>
                <Link to="/" onClick={()=>setIsOpenMenu(false)}>ShopEasy</Link>

            </div>
            <div className={`navbar-links${isOpenMenu? "active":""}`}>
                <ul>
                    <li onClick={()=>setIsOpenMenu(false)}><Link to="/">Home</Link></li>
                    <li><Link to = "/products">Products</Link></li>
                    <li><Link to = "/about-us">About us</Link></li>
                    <li><Link to ="/link-us">Contact us</Link></li>
                   </ul>

            </div>
         <div className='navbar-icons'>
            <div className='search-container'>
                <form className= {`search-form ${isSearchOpen?"active" : ""}`} onSubmit={handleSearchSubmit}>
                <input type = "text"
                 className='search-input'
                 value={searchQuery}
                 onChange = {(e)=> setSearchQuery(e.target.value)}
                 placeholder='search'/>
               <button  type = "button"  className='search-icons' onClick = {toggleSearch}>
                    <SearchIcon focusable="false"/>
                 </button>

                </form>
                  
            </div>
           <div className='cart-container'>
            <Link to="/cart">
            <ShoppingCartIcon className="icon"/>
            <span className="cart-badge">{cartItems.length}</span>
            </Link>


           </div>
           {isAuthenticated ? (
  <UserDashBoard user={user} />
) : (
  <Link to="/register" className='register-link'>
    <PersonAddIcon className="icon" />
  </Link>
)}

        <div className='navbar-hamburger' onClick ={toogle}>
            {isOpenMenu?<CloseIcon className="icon"/>:<MenuIcon className="icon"/>}

        </div>
         </div>
        </div>
      
    </nav>
  )
}

export default Navbar