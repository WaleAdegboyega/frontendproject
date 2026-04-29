function SearchBar({ searchQuery, onSearchChange }) {
    return (
        <div className="search-bar">
            <div className="search-input-wrapper">
                {/* The magnifying glass icon */}
                <span className="search-icon">🔍</span>

                <input
                    type="text"
                    placeholder="Search products, categories..."
                    value={searchQuery}
                    // 🔑 onChange fires every time a key is pressed.
                    // e.target.value is what's currently in the input box.
                    // We pass it UP to the parent via onSearchChange callback.
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="search-input"
                />

                {/* Clear button — only shows when there's text */}
                {searchQuery && (
                    <button
                        className="clear-btn"
                        onClick={() => onSearchChange("")}
                        title="Clear search"
                    >
                        ✕
                    </button>
                )}
            </div>
        </div>
    );
}

export default SearchBar;
