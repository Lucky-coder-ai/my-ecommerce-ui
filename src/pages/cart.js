import React from "react";
import CartItemsComponent from "../components/cartItemsComponent";
import { useSelector } from "react-redux";

const Cart = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    
    return (
        <div>
            <CartItemsComponent cartItems = {cartItems}/>
        </div>
    )
}

export default Cart;