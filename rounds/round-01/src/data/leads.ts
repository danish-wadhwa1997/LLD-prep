import type { Lead, Owner, StageDefinition } from '../types'

/**
 * Static stage metadata used by the board to render columns in a stable order.
 * In a real app this could come from backend configuration.
 */
export const STAGES: StageDefinition[] = [
  { id: 'new', label: 'New', description: 'Fresh inbound opportunities' },
  { id: 'contacted', label: 'Contacted', description: 'First outreach complete' },
  { id: 'qualified', label: 'Qualified', description: 'Needs confirmed and active' },
  { id: 'closed', label: 'Closed', description: 'Won deals this cycle' },
]

/**
 * Lead entities are intentionally normalized and only keep `ownerId`.
 * Owner display data lives in `initialOwners` so changes can be made in one place.
 */
export const initialLeads: Lead[] = [
  {
    id: 'lead-1',
    name: 'Riya Malhotra',
    company: 'Acme Labs',
    dealValue: 18000,
    stage: 'new',
    ownerId: 'owner-1',
    updatedAt: '2026-04-20T09:30:00Z',
  },
  {
    id: 'lead-2',
    name: 'Marcus Bell',
    company: 'Northstar Health',
    dealValue: 24000,
    stage: 'contacted',
    ownerId: 'owner-2',
    updatedAt: '2026-04-21T11:45:00Z',
  },
  {
    id: 'lead-3',
    name: 'Sara Kim',
    company: 'BluePeak Media',
    dealValue: 12500,
    stage: 'qualified',
    ownerId: 'owner-1',
    updatedAt: '2026-04-22T14:15:00Z',
  },
  {
    id: 'lead-4',
    name: 'Ankit Rao',
    company: 'Orbit Retail',
    dealValue: 31200,
    stage: 'new',
    ownerId: 'owner-3',
    updatedAt: '2026-04-19T08:10:00Z',
  },
  {
    id: 'lead-5',
    name: 'Chloe Hart',
    company: 'Nimbus Systems',
    dealValue: 28750,
    stage: 'closed',
    ownerId: 'owner-2',
    updatedAt: '2026-04-18T16:05:00Z',
  },
  {
    id: 'lead-6',
    name: 'Ishaan Verma',
    company: 'PulseCare',
    dealValue: 15600,
    stage: 'contacted',
    ownerId: 'owner-3',
    updatedAt: '2026-04-23T07:20:00Z',
  },
]

/**
 * Separate owner entities make it easier to evolve owner metadata independently
 * from leads and mirror how backend APIs often model related resources.
 */
export const initialOwners: Owner[] = [
  { id: 'owner-1', name: 'Aditi' },
  { id: 'owner-2', name: 'Dev' },
  { id: 'owner-3', name: 'Mira' },
]
