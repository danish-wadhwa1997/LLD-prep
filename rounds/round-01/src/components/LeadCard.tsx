import { STAGES } from '../data/leads'
import type { LeadId, LeadView, StageId } from '../types'

interface LeadCardProps {
  lead: LeadView
  onMove: (leadId: LeadId, nextStage: StageId) => void
}

export function LeadCard({ lead, onMove }: LeadCardProps) {
  const availableStages = STAGES.filter((stage) => stage.id !== lead.stage)

  return (
    <article className="lead-card">
      <div className="lead-card-top">
        <div>
          <h3>{lead.name}</h3>
          <p>{lead.company}</p>
        </div>
        <span className="deal-value">${lead.dealValue.toLocaleString('en-US')}</span>
      </div>

      <div className="lead-meta">
        <span>Owner: {lead.ownerName}</span>
        <span>Updated {new Date(lead.updatedAt).toLocaleDateString('en-US')}</span>
      </div>

      <div className="lead-actions" aria-label={`Move ${lead.name} to another stage`}>
        {availableStages.map((stage) => (
          <button key={stage.id} type="button" onClick={() => onMove(lead.id, stage.id)}>
            Move to {stage.label}
          </button>
        ))}
      </div>
    </article>
  )
}
