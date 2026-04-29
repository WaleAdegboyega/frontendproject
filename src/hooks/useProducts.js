import { useState, useMemo } from "react";
import { products, getCategories } from "../services/productService.js";

export function useProducts() {
    // ─────────────────────────────────────────────
    // 🗃️ STORED STATE (the real data and user choices)
    // These are the "controls" the user adjusts.
    // ─────────────────────────────────────────────
    const [searchQuery, setSearchQuery] = useState("");
    // ^ What the user typed in the search box. Starts empty.

    const [selectedCategory, setSelectedCategory] = useState("All");
    // ^ Which category button is selected. Starts as "All".

    const [sortOrder, setSortOrder] = useState("default");
    // ^ How to sort: "default" | "low-to-high" | "high-to-low"

    const [cart, setCart] = useState([]);
    // ^ Array of product objects added to cart.

    // ─────────────────────────────────────────────
    // 🧠 DERIVED STATE (computed from stored state)
    // We never change the `products` array.
    // We just compute a filtered/sorted/searched VIEW of it.
    // ─────────────────────────────────────────────

    // useMemo = "only re-compute this when these values change"
    // Without useMemo, this runs on EVERY render (wasteful).
    // With useMemo, it only re-runs when searchQuery, selectedCategory, or sortOrder changes.
    const filteredProducts = useMemo(() => {
        // Step 1: Start with ALL products from the warehouse
        let result = [...products];

        // ──────────────────────────────────────────────────────
        // 🔍 STEP 1: SEARCH
        // Convert both sides to lowercase so "headphones" matches "Headphones"
        // .includes() checks if one string contains another
        // ──────────────────────────────────────────────────────
        if (searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase();
            result = result.filter((product) =>
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
            );
        }

        // ──────────────────────────────────────────────────────
        // 🏷️ STEP 2: FILTER BY CATEGORY
        // If "All" is selected, skip. Otherwise, only keep
        // products whose category matches what was selected.
        // ──────────────────────────────────────────────────────
        if (selectedCategory !== "All") {
            result = result.filter(
                (product) => product.category === selectedCategory
            );
        }

        // ──────────────────────────────────────────────────────
        // 💰 STEP 3: SORT BY PRICE
        // .sort() rearranges the array IN PLACE.
        // (a, b) => a.price - b.price means: if result is negative,
        // put `a` before `b` (ascending). If positive, put `b` first.
        // ──────────────────────────────────────────────────────
        if (sortOrder === "low-to-high") {
            result = result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === "high-to-low") {
            result = result.sort((a, b) => b.price - a.price);
        }

        return result;

        // 🔑 KEY POINT: The original `products` array is NEVER modified.
        // We always start with a fresh copy: [...products]
        // This is immutable data pattern — a core React principle.
    }, [searchQuery, selectedCategory, sortOrder]);
    // ^ Only re-run when one of these three values changes.

    // ─────────────────────────────────────────────
    // 🛒 CART OPERATIONS
    // ─────────────────────────────────────────────

    function addToCart(product) {
        // Check if the item is already in the cart
        const alreadyInCart = cart.find((item) => item.id === product.id);
        if (alreadyInCart) {
            // If yes, increase its quantity
            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            // If no, add it with quantity = 1
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    }

    function removeFromCart(productId) {
        setCart(cart.filter((item) => item.id !== productId));
    }

    // Total number of items across all cart entries
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    // Total price of everything in the cart
    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // All available categories (computed once from service)
    const categories = getCategories();

    // ─────────────────────────────────────────────
    // 📤 RETURN everything the UI needs
    // ─────────────────────────────────────────────
    return {
        // Data
        filteredProducts,   // the processed list shown to user
        categories,         // for the filter buttons
        cart,
        cartCount,
        cartTotal,
        // State values (so UI can show what's selected)
        searchQuery,
        selectedCategory,
        sortOrder,
        // Setters (so UI can trigger changes)
        setSearchQuery,
        setSelectedCategory,
        setSortOrder,
        // Cart actions
        addToCart,
        removeFromCart,
    };
}
