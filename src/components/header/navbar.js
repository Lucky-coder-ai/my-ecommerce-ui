import React, { useState } from "react";
import './navbar.css';
import Shopspherelogo from '../../assets/Shopspherelogo.png';
import Link from '@mui/material/Link';
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import { Link as RouterLink } from "react-router-dom";
import SearchField from '../searchfield';
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "../../features/cartSlice";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const cartItems = useSelector((state) => state.cart.cartItems || []);
  const dispatch = useDispatch()
  const totalqty = cartItems?.reduce((sum,item) =>sum+item.qty, 0);
  const showCartItems = () => {
    dispatch(toggleCart());
  }

    return (
      <div>
         <AppBar position="static">
           <Toolbar>
           <div className="navbar-left" >
            <img src={Shopspherelogo} alt="shopsphere" className="logo" />
            <h2 className="brand">shopsphere</h2>
          </div>
      
     
              <div className="search">
            {/* <form>
              <input type="search" placeholder="search products..." />
              <button type="submit">search
              </button>
            </form> */}
            <SearchField value = {query} onchange={setQuery}   onSubmit={() => {
            // filter products or navigate with query
          }}/>
          </div>
          <div className="menuOptions">
                     <Button color="inherit" component={RouterLink} to='/'>Home</Button>
              <Button color="inherit" component={RouterLink} to='/products'>Products</Button>
            <IconButton color="inherit" component={RouterLink} to='/cart'>
              <Badge badgeContent={totalqty} color="error"/>
              <ShoppingCartIcon/>
            </IconButton>
          </div>

           </Toolbar>
         </AppBar>
      </div>
    );
}
export default Navbar;