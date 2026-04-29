function ProductCard({ product, onAddToCart }) {
    // Render stars based on rating
    // e.g., rating 4.5 → "★★★★☆"
    function renderStars(rating) {
        const fullStars = Math.floor(rating);          // whole stars
        const hasHalf = rating % 1 >= 0.5;             // half star?
        const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0); // remaining

        return (
            <span className="stars">
                {"★".repeat(fullStars)}
                {hasHalf ? "½" : ""}
                {"☆".repeat(emptyStars)}
            </span>
        );
    }

    return (
        <div className={`product-card ${!product.inStock ? "out-of-stock" : ""}`}>
            {/* Product Image */}
            <div className="product-image-wrapper">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    // Fallback if image fails to load
                    onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x300?text=No+Image";
                    }}
                />
                {/* Out of stock badge */}
                {!product.inStock && (
                    <span className="out-of-stock-badge">Out of Stock</span>
                )}
                {/* Category badge */}
                <span className="category-badge">{product.category}</span>
            </div>

            {/* Product Info */}
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                {/* Rating */}
                <div className="product-rating">
                    {renderStars(product.rating)}
                    <span className="rating-number">({product.rating})</span>
                </div>

                {/* Price and CTA Row */}
                <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>

                    <button
                        className="add-to-cart-btn"
                        // 🔑 We call onAddToCart with THIS product's data
                        // The parent (useProducts hook) handles the cart update logic
                        onClick={() => onAddToCart(product)}
                        disabled={!product.inStock}
                    >
                        {product.inStock ? "Add to Cart" : "Unavailable"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
