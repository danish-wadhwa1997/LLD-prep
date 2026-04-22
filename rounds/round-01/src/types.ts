export type StageId = 'new' | 'contacted' | 'qualified' | 'closed'
export type LeadId = string

export interface Lead {
  id: LeadId
  name: string
  company: string
  dealValue: number
  stage: StageId
  ownerId: string
  updatedAt: string
}

export interface LeadView extends Lead {
  ownerName: string
}

export interface StageDefinition {
  id: StageId
  label: string
  description: string
}

export interface StageView extends StageDefinition {
  leads: LeadView[]
  count: number
  stageValue: number
}

export interface FilterState {
  ownerId: string
}

export interface Owner {
  id: string
  name: string
}

export interface LeadsState {
  leadsById: Record<LeadId, Lead>
  leadOrder: LeadId[]
  ownersById: Record<string, Owner>
  ownerOrder: string[]
  filters: FilterState
}

export interface LeadsContextValue {
  state: LeadsState
  owners: Owner[]
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  moveLeadToStage: (leadId: LeadId, nextStage: StageId) => void
}

export interface PipelineView {
  filters: FilterState
  owners: Owner[]
  stages: StageView[]
  totalValue: number
  visibleLeadCount: number
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  moveLeadToStage: (leadId: LeadId, nextStage: StageId) => void
}
