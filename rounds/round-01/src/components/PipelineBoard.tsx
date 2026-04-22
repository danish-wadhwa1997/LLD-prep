import { FilterBar } from './FilterBar'
import { StageColumn } from './StageColumn'
import { usePipelineView } from '../hooks/usePipelineView'

export function PipelineBoard() {
  const {
    filters,
    owners,
    stages,
    totalValue,
    visibleLeadCount,
    updateFilter,
    moveLeadToStage,
  } = usePipelineView()

  return (
    <main className="app-shell">
      <div className="app-frame">
        <section className="hero-panel">
          <p className="eyebrow">Round 01</p>
          <h1>CRM Pipeline Board</h1>
          <p>
            This first increment keeps a single source of truth for leads and filters,
            then derives the grouped stage view for rendering. That gives us a stable
            base before we introduce drag-and-drop or backend sync.
          </p>
        </section>

        <FilterBar
          filters={filters}
          owners={owners}
          totalValue={totalValue}
          visibleLeadCount={visibleLeadCount}
          onOwnerChange={(ownerId) => updateFilter('ownerId', ownerId)}
        />

        <section className="board-grid" aria-label="Leads by stage">
          {stages.map((stage) => (
            <StageColumn key={stage.id} stage={stage} onMoveLead={moveLeadToStage} />
          ))}
        </section>
      </div>
    </main>
  )
}
