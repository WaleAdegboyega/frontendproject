function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
    return (
        <div className="category-filter">
            <p className="filter-label">Filter by Category:</p>
            <div className="category-buttons">
                {/* 
            🔑 KEY CONCEPT: Mapping over data to render UI.
            For every category string, we render a <button>.
            We compare category === selectedCategory to
            decide which button should look "active" (highlighted).
          */}
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onCategoryChange(category)}
                        // Conditionally apply "active" class if this is the selected category
                        className={`category-btn ${selectedCategory === category ? "category-btn--active" : ""
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default CategoryFilter;
