import './App.css';
import { Route, Routes} from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './features/conterSlice';
import Navbar from './components/header/navbar';
import Home from './pages/home';
import Products from './pages/products';
import Cart from './pages/cart';

function App() {
  const count = useSelector((state=> state.counter.value));
  const showCart = useSelector((state) => state.cart.showCart);
  const dispatch = useDispatch()
  return (
    <div>
     <div>
      <Navbar/>
      {/* <p>{count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button> */}
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/products' element={<Products/>}></Route>
   <Route path='/cart' element={<Cart/>}></Route>
      </Routes>

     </div>
    </div>
  );
}

export default App;
