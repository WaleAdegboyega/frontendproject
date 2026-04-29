function CartSidebar({ cart, onRemove, cartTotal, isOpen, onClose }) {
    return (
        <>
            {/* Dark overlay behind sidebar */}
            {isOpen && (
                <div className="cart-overlay" onClick={onClose} />
            )}

            {/* Sidebar panel */}
            <div className={`cart-sidebar ${isOpen ? "cart-sidebar--open" : ""}`}>
                <div className="cart-header">
                    <h2>🛒 Your Cart</h2>
                    <button className="cart-close-btn" onClick={onClose}>✕</button>
                </div>

                {/* Empty state */}
                {cart.length === 0 ? (
                    <div className="cart-empty">
                        <p>🛍️ Your cart is empty.</p>
                        <p>Start adding products!</p>
                    </div>
                ) : (
                    <>
                        {/* Cart items list */}
                        <div className="cart-items">
                            {/* 
                  🔑 KEY CONCEPT: Mapping over the cart array to render each item.
                  Each cart item has the original product data PLUS a quantity field.
                */}
                            {cart.map((item) => (
                                <div key={item.id} className="cart-item">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="cart-item-image"
                                    />
                                    <div className="cart-item-info">
                                        <p className="cart-item-name">{item.name}</p>
                                        <p className="cart-item-price">
                                            ${item.price.toFixed(2)} × {item.quantity} ={" "}
                                            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                                        </p>
                                    </div>
                                    <button
                                        className="remove-btn"
                                        onClick={() => onRemove(item.id)}
                                        title="Remove item"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Cart total */}
                        <div className="cart-footer">
                            <div className="cart-total">
                                <span>Total:</span>
                                <strong>${cartTotal.toFixed(2)}</strong>
                            </div>
                            <button className="checkout-btn">Proceed to Checkout →</button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

export default CartSidebar;
