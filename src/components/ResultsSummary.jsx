function ResultsSummary({ count, searchQuery, selectedCategory, sortOrder }) {
    // Build a readable summary string
    let summary = `Showing ${count} product${count > 1 ? "s" : ""}`;

    if (searchQuery) {
        summary += ` for "${searchQuery}"`;
    }

    if (selectedCategory !== "All") {
        summary += ` in ${selectedCategory}`;
    }

    if (sortOrder === "low-to-high") {
        summary += " · sorted by price ↑";
    } else if (sortOrder === "high-to-low") {
        summary += " · sorted by price ↓";
    }

    return (
        <div className="results-summary">
            <p>{summary}</p>
            {count === 0 && (
                <p className="no-results-hint">
                    💡 Try a different search term or category.
                </p>
            )}
        </div>
    );
}

export default ResultsSummary;
