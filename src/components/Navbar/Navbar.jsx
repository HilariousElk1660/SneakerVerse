import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faUser, faMoon, faBagShopping } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom'
import "./Navbar.css";
import SearchBox from "../SearchBox/SearchBox.jsx";
import { useCart } from '../../context/CartContext.jsx'; // Import useCart

function Navbar({ onCartClick }) {
  const [content, setContent] = useState('');
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleInput = (e) => {
    setContent(e.target.innerText);
  };

  const handleFocus = (e) => {
    setContent('');
    e.target.innerText = '';
  };

  return (
    <div className="nav-bar">
      <div className="right-side">
        <div className="nav-icons">
          <FontAwesomeIcon icon={faMoon} />
          <FontAwesomeIcon icon={faUser} />
          <div onClick={onCartClick} style={{ cursor: "pointer", position: "relative" }}>
            <FontAwesomeIcon icon={faBagShopping} />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </div>
        </div>
        <div className="search-bar">
          <div className="overlap-group">
            <div className="search-alt-svgrepo">
              <FontAwesomeIcon icon={faSearch} />
            </div>
            <SearchBox />
          </div>
        </div>
      </div>
      <div className="nav-links">
        <Link to='/all-products' className="text-wrapper-2">All Products</Link>
        <Link to='/' className="text-wrapper-3">Men</Link>
        <Link to='/' className="text-wrapper-4">Women</Link>
        <Link to='/' className="text-wrapper-5">Kids</Link>
      </div>

      <Link to='/' className="text-wrapper-6">Sneaker Verse</Link>
    </div>
  );
};

export default Navbar;