import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import Shop from './Pages/Shop.jsx';
import Cart from './Pages/Cart/Cart.jsx';
import Checkout from './Pages/Checkout/Checkout.jsx';
import NotFound from './Pages/NotFound/NotFound.jsx';
import SideCart from './components/SideCart/SideCart.jsx';
import Navbar from './components/Navbar/Navbar.jsx';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleCartToggle = () => {
    setIsCartOpen((prev) => !prev);
  };

  return (
    <Router>
      <Navbar onCartClick={handleCartToggle} />
      <SideCart open={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/all-products' element={<Shop />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
