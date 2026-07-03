const FILTERS = [
  { key: 'all', label: 'Todas' },
  { key: 'active', label: 'Pendientes' },
  { key: 'done', label: 'Completadas' },
]

export default function FilterBar({ current, onChange, counts }) {
  return (
    <div className="filter-bar" role="tablist">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          role="tab"
          aria-selected={current === f.key}
          className={current === f.key ? 'active' : ''}
          onClick={() => onChange(f.key)}
        >
          {f.label} ({counts[f.key]})
        </button>
      ))}
    </div>
  )
}
