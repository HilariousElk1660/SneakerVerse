import { ShoppingCart, Package, Star } from "lucide-react";
import './Loader.css'
import Navbar from '../Navbar/Navbar.jsx';

function Loading() {
    return (
        <>
        <div className="loading-container">
            <div className="loading-content">
                <div className="main-loader">
                    <div className="cart-animation">
                        <ShoppingCart size={48} className="cart-icon" />
                        <div className="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                    <h2 className="loading-title">Loading Your Shopping Experience</h2>
                    <p className="loading-subtitle">Please wait while we prepare everything for you...</p>
                </div>
                <div className="progress-container">
                    <div className="progress-bar">
                        <div className="progress-fill"></div>
                    </div>
                </div>
                <div className="skeleton-products">
                    <div className="skeleton-product">
                        <div className="skeleton-image"></div>
                        <div className="skeleton-content">
                            <div className="skeleton-line skeleton-title"></div>
                            <div className="skeleton-line skeleton-price"></div>
                            <div className="skeleton-stars">
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                            </div>
                        </div>
                    </div>

                    <div className="skeleton-product">
                        <div className="skeleton-image"></div>
                        <div className="skeleton-content">
                            <div className="skeleton-line skeleton-title"></div>
                            <div className="skeleton-line skeleton-price"></div>
                            <div className="skeleton-stars">
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                            </div>
                        </div>
                    </div>

                    <div className="skeleton-product">
                        <div className="skeleton-image"></div>
                        <div className="skeleton-content">
                            <div className="skeleton-line skeleton-title"></div>
                            <div className="skeleton-line skeleton-price"></div>
                            <div className="skeleton-stars">
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                                <Star size={12} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="floating-icons">
                    <Package className="floating-icon icon-1" size={24} />
                    <ShoppingCart className="floating-icon icon-2" size={20} />
                    <Package className="floating-icon icon-3" size={28} />
                    <ShoppingCart className="floating-icon icon-4" size={16} />
                </div>
            </div>
        </div>
        </>
    )
}

export default Loading;