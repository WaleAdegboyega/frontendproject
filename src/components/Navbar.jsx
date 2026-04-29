function Navbar({ cartCount, onCartOpen }) {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <span className="brand-icon">🛍️</span>
                <span className="brand-name">ReactMart</span>
                <span className="brand-sub">Data Operations Demo</span>
            </div>

            <button className="cart-btn" onClick={onCartOpen}>
                <span className="cart-btn-icon">🛒</span>
                <span className="cart-btn-text">Cart</span>
                {/* 
            Only show the badge if cart has items (cartCount > 0).
            This is a conditional render — no badge when cart is empty.
          */}
                {cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                )}
            </button>
        </nav>
    );
}

export default Navbar;
