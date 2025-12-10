import { useState } from 'react';
import CardComponent from '../components/cardcomponent';
import mockData from '../mockData.json';
import { addToCart } from '../features/cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import CartItemsComponent from '../components/cartItemsComponent';

const Products = () => {

  const [productsData, setProductsData] = useState(mockData);
  const showCart = useSelector((state) => state.cart.showCart);
  const cartItems = useSelector((state) => state.cart.cartItems || [])
  const dispatch = useDispatch()
  const handleAddToCart = (product) => {
    dispatch(addToCart(product)); //send full product obj
  }
  return (
    <div>
      <CardComponent products = {productsData.Products} addtoCart= {handleAddToCart}/>
    </div>
  );
}

export default Products;
