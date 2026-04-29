import { useState } from "react";
import { useProducts } from "../hooks/useProducts";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortDropdown from "../components/SortDropdown";
import ProductCard from "../components/ProductCard";
import CartSidebar from "../components/CartSidebar";
import ResultsSummary from "../components/ResultsSummary";

function ProductsPage() {
    // 🔑 All data operations come from our custom hook.
    // Destructure only what we need.
    const {
        filteredProducts,
        categories,
        cart,
        cartCount,
        cartTotal,
        searchQuery,
        selectedCategory,
        sortOrder,
        setSearchQuery,
        setSelectedCategory,
        setSortOrder,
        addToCart,
        removeFromCart,
    } = useProducts();

    // Local UI state — only controls whether cart sidebar is open.
    // This is NOT in useProducts because it's purely visual, not data-related.
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Track recently added product for visual feedback
    const [addedProductId, setAddedProductId] = useState(null);

    function handleAddToCart(product) {
        addToCart(product);
        // Flash confirmation feedback
        setAddedProductId(product.id);
        setTimeout(() => setAddedProductId(null), 1500);
    }

    return (
        <div className="app">
            {/* ── NAVBAR ── */}
            <Navbar
                cartCount={cartCount}
                onCartOpen={() => setIsCartOpen(true)}
            />

            {/* ── CART SIDEBAR ── */}
            <CartSidebar
                cart={cart}
                onRemove={removeFromCart}
                cartTotal={cartTotal}
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />

            {/* ── MAIN CONTENT ── */}
            <main className="main-content">

                {/* ── HERO SECTION ── */}
                <div className="hero">
                    <h1 className="hero-title">🛍️ ReactMart</h1>
                    <p className="hero-subtitle">
                        A live demo of filtering, searching, and sorting in React
                    </p>
                </div>

                {/* ── CONTROLS PANEL ── */}
                <div className="controls-panel">
                    {/* Search Input */}
                    <SearchBar
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                    // 🧠 When user types, setSearchQuery updates state.
                    // State change → React re-renders → useMemo re-computes filteredProducts.
                    // That new list flows back down to the product grid below.
                    />

                    <div className="controls-row">
                        {/* Category Filter Buttons */}
                        <CategoryFilter
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                        />

                        {/* Sort Dropdown */}
                        <SortDropdown
                            sortOrder={sortOrder}
                            onSortChange={setSortOrder}
                        />
                    </div>
                </div>

                {/* ── RESULTS SUMMARY ── */}
                <ResultsSummary
                    count={filteredProducts.length}
                    searchQuery={searchQuery}
                    selectedCategory={selectedCategory}
                    sortOrder={sortOrder}
                />

                {/* ── PRODUCT GRID ── */}
                {filteredProducts.length === 0 ? (
                    // Empty state when no products match
                    <div className="empty-state">
                        <p className="empty-icon">🔍</p>
                        <p className="empty-title">No products found</p>
                        <p className="empty-text">Try changing your search or filters.</p>
                        <button
                            className="reset-btn"
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedCategory("All");
                                setSortOrder("default");
                            }}
                        >
                            Reset All Filters
                        </button>
                    </div>
                ) : (
                    // 🔑 KEY CONCEPT: Mapping over filteredProducts (derived state)
                    // Each product gets its own card component.
                    // The key prop helps React track which card is which during re-renders.
                    <div className="product-grid">
                        {filteredProducts.map((product) => (
                            <div
                                key={product.id}
                                className={`product-card-wrapper ${addedProductId === product.id ? "just-added" : ""
                                    }`}
                            >
                                <ProductCard
                                    product={product}
                                    onAddToCart={handleAddToCart}
                                />
                                {/* Added to cart confirmation flash */}
                                {addedProductId === product.id && (
                                    <div className="added-toast">✓ Added to cart!</div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default ProductsPage;
