import { useMemo } from 'react'
import { STAGES } from '../data/leads'
import { useLeads } from '../context/LeadsContext'
import type { LeadView, PipelineView, StageView } from '../types'

/**
 * Shapes normalized entities into a board-friendly view model.
 * This is where filtering, joining related entities, and grouping by stage happens.
 */
export function usePipelineView(): PipelineView {
  const { state, owners, updateFilter, moveLeadToStage } = useLeads()

  const view = useMemo(() => {
    const groupedLeads = Object.fromEntries(
      STAGES.map((stage) => [stage.id, [] as LeadView[]]),
    ) as Record<StageView['id'], LeadView[]>
    let totalValue = 0
    let visibleLeadCount = 0

    state.leadOrder.forEach((leadId) => {
      const lead = state.leadsById[leadId]
      const owner = state.ownersById[lead.ownerId]
      const passesOwnerFilter =
        state.filters.ownerId === 'all' || lead.ownerId === state.filters.ownerId

      if (!passesOwnerFilter) {
        return
      }

      // Join owner display data at the edge so the canonical store stays normalized.
      groupedLeads[lead.stage].push({
        ...lead,
        ownerName: owner?.name ?? 'Unknown owner',
      })
      totalValue += lead.dealValue
      visibleLeadCount += 1
    })

    const stages: StageView[] = STAGES.map((stage) => {
      const leads = groupedLeads[stage.id]
      const stageValue = leads.reduce((sum, lead) => sum + lead.dealValue, 0)

      return {
        ...stage,
        leads,
        count: leads.length,
        stageValue,
      }
    })

    return {
      stages,
      totalValue,
      visibleLeadCount,
    }
  }, [state])

  return {
    filters: state.filters,
    owners,
    updateFilter,
    moveLeadToStage,
    ...view,
  }
}
