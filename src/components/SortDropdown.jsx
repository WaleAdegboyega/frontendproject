function SortDropdown({ sortOrder, onSortChange }) {
    return (
        <div className="sort-dropdown">
            <label htmlFor="sort-select" className="sort-label">
                Sort by Price:
            </label>
            <select
                id="sort-select"
                value={sortOrder}
                onChange={(e) => onSortChange(e.target.value)}
                className="sort-select"
            >
                {/* 
            Each <option> value must match what useProducts.js checks for:
            "default" | "low-to-high" | "high-to-low"
          */}
                <option value="default">Default</option>
                <option value="low-to-high">Price: Low → High</option>
                <option value="high-to-low">Price: High → Low</option>
            </select>
        </div>
    );
}

export default SortDropdown;
