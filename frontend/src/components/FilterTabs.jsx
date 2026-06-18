const FILTERS = [
  { key: 'all',       label: 'All' },
  { key: 'active',    label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

const FilterTabs = ({ filter, setFilter, tasks }) => {
  const getCounts = (key) => {
    if (key === 'all')       return tasks.length;
    if (key === 'active')    return tasks.filter((t) => !t.completed).length;
    if (key === 'completed') return tasks.filter((t) => t.completed).length;
    return 0;
  };

  return (
    <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          role="tab"
          aria-selected={filter === key}
          id={`filter-tab-${key}`}
          className={`filter-tab ${filter === key ? 'active' : ''}`}
          onClick={() => setFilter(key)}
        >
          {label}
          <span className="tab-count">{getCounts(key)}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
