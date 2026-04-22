import type { FilterState, Owner } from '../types'

interface FilterBarProps {
  filters: FilterState
  owners: Owner[]
  totalValue: number
  visibleLeadCount: number
  onOwnerChange: (ownerId: string) => void
}

export function FilterBar({
  filters,
  owners,
  totalValue,
  visibleLeadCount,
  onOwnerChange,
}: FilterBarProps) {
  return (
    <section className="toolbar" aria-label="Pipeline filters">
      <div className="toolbar-group">
        <label htmlFor="owner-filter">Filter by owner</label>
        <select
          id="owner-filter"
          value={filters.ownerId}
          onChange={(event) => onOwnerChange(event.target.value)}
        >
          <option value="all">All owners</option>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.name}
            </option>
          ))}
        </select>
      </div>

      <div className="toolbar-stats" aria-label="Board summary">
        <span className="stat-pill">{visibleLeadCount} visible leads</span>
        <span className="stat-pill">
          ${totalValue.toLocaleString('en-US')} pipeline value
        </span>
      </div>
    </section>
  )
}
