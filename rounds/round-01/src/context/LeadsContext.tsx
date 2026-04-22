import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { initialLeads, initialOwners } from '../data/leads'
import type { FilterState, Lead, LeadId, LeadsContextValue, LeadsState, Owner, StageId } from '../types'

const LeadsContext = createContext<LeadsContextValue | null>(null)

/**
 * Builds the canonical store shape for the feature.
 * We keep entities normalized here and derive board-specific views elsewhere.
 */
function createInitialState(): LeadsState {
  const leadsById: Record<LeadId, Lead> = {}
  const leadOrder: LeadId[] = []
  const ownersById: Record<string, Owner> = {}
  const ownerOrder: string[] = []

  initialLeads.forEach((lead) => {
    leadsById[lead.id] = lead
    leadOrder.push(lead.id)
  })

  initialOwners.forEach((owner) => {
    ownersById[owner.id] = owner
    ownerOrder.push(owner.id)
  })

  return {
    leadsById,
    leadOrder,
    ownersById,
    ownerOrder,
    filters: {
      ownerId: 'all',
    },
  }
}

interface LeadsProviderProps {
  children: ReactNode
}

/**
 * Owns the source of truth for lead entities, owner entities, and board-level filters.
 * Components consume this store through typed hooks instead of managing duplicated state.
 */
export function LeadsProvider({ children }: LeadsProviderProps) {
  const [state, setState] = useState<LeadsState>(createInitialState)

  /**
   * Owner list is exposed in a stable display order for filters and future controls.
   */
  const owners = useMemo<Owner[]>(() => {
    return state.ownerOrder.map((ownerId) => state.ownersById[ownerId])
  }, [state])

  /**
   * Filter updates stay in the same canonical store as the data they affect.
   * That keeps feature state colocated and easier to reason about in interviews.
   */
  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setState((current) => ({
      ...current,
      filters: {
        ...current.filters,
        [key]: value,
      },
    }))
  }

  /**
   * Stage changes update the canonical lead entity. The grouped board view is
   * re-derived from this state instead of being stored separately.
   */
  const moveLeadToStage = (leadId: LeadId, nextStage: StageId) => {
    setState((current) => {
      const lead = current.leadsById[leadId]
      if (!lead || lead.stage === nextStage) {
        return current
      }

      return {
        ...current,
        leadsById: {
          ...current.leadsById,
          [leadId]: {
            ...lead,
            stage: nextStage,
            updatedAt: new Date().toISOString(),
          },
        },
      }
    })
  }

  const value: LeadsContextValue = {
    state,
    owners,
    updateFilter,
    moveLeadToStage,
  }

  return <LeadsContext.Provider value={value}>{children}</LeadsContext.Provider>
}

/**
 * Convenience hook that enforces provider usage and hides raw context access.
 */
export function useLeads() {
  const context = useContext(LeadsContext)

  if (!context) {
    throw new Error('useLeads must be used inside LeadsProvider')
  }

  return context
}
