import type { LeadId, StageId, StageView } from '../types'
import { LeadCard } from './LeadCard'

interface StageColumnProps {
  stage: StageView
  onMoveLead: (leadId: LeadId, nextStage: StageId) => void
}

export function StageColumn({ stage, onMoveLead }: StageColumnProps) {
  return (
    <section className="stage-column" aria-labelledby={`stage-${stage.id}`}>
      <header className="stage-header">
        <div className="stage-title-group">
          <h2 id={`stage-${stage.id}`}>{stage.label}</h2>
          <p>${stage.stageValue.toLocaleString('en-US')} in this stage</p>
        </div>
        <span className={`stage-chip ${stage.id}`}>{stage.count}</span>
      </header>

      <p className="stage-description">{stage.description}</p>

      <div className="lead-list">
        {stage.leads.length > 0 ? (
          stage.leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} onMove={onMoveLead} />
          ))
        ) : (
          <div className="empty-card">No leads in this stage.</div>
        )}
      </div>
    </section>
  )
}
