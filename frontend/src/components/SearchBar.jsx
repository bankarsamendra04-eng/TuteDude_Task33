function SearchBar({ searchQuery, onSearchChange, statusFilter, onFilterChange }) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <label htmlFor="task-search" className="sr-only">
          Search tasks
        </label>
        <input
          id="task-search"
          type="text"
          className="input"
          placeholder="Search tasks by title or description..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onSearchChange('')}
          >
            Clear
          </button>
        )}
      </div>

      <div className="filter-group" role="group" aria-label="Filter tasks by status">
        {['all', 'pending', 'completed'].map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-btn ${statusFilter === filter ? 'active' : ''}`}
            onClick={() => onFilterChange(filter)}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;
