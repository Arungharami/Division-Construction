import { LeadData, AIScoringResult, generateLeadSummaryAndScore } from './ai';
import { safeLocalStorage } from './localStorage';

export interface LeadRecord extends LeadData {
  id: string;
  createdAt: string;
  status: 'New' | 'Reviewed' | 'Consultation Scheduled' | 'Estimate Needed' | 'Proposal Sent' | 'Follow-Up' | 'Converted' | 'Closed';
  aiSummary: string;
  leadScore: number;
  urgency: 'Low' | 'Medium' | 'High';
  suggestedAction: string;
  followUpEmail: string;
  notes: string;
}

// Initial mockup data to populate the dashboard for demonstration
const MOCK_LEADS: LeadRecord[] = [
  {
    id: 'lead-1',
    name: 'Sarah Jenkins',
    phone: '(310) 555-0192',
    email: 'sarah.j@gmail.com',
    address: '1428 Genesee Ave, Los Angeles, CA 90046',
    projectType: 'Home Additions',
    budgetRange: '$300k - $500k',
    timeline: '1-2 months',
    permitStatus: 'No, need permit support',
    hasPlans: 'No, need design coordination',
    description: 'Looking to add a 600 sq ft master suite addition in the backyard, plus remodel the existing kitchen to open it up into the living room.',
    bestTime: 'Afternoon',
    contactMethod: 'Phone',
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(), // 2 days ago
    status: 'New',
    aiSummary: 'Client Sarah Jenkins is requesting a Home Additions project in Los Angeles. Budget is $300k-$500k, looking to start in 1-2 months. Needs design coordination and permit support.',
    leadScore: 82,
    urgency: 'High',
    suggestedAction: 'IMMEDIATE OUTREACH: Call client to schedule an in-person site visit. Send proposal intro email.',
    followUpEmail: '',
    notes: 'Called once, left voicemail. Highly motivated developer/investor vibe.',
    uploadedFiles: ['sketches.pdf']
  },
  {
    id: 'lead-2',
    name: 'Robert Vance',
    phone: '(818) 555-8821',
    email: 'robert@vancedesign.com',
    address: '3229 La Clede Ave, Los Angeles, CA 90039',
    projectType: 'Full House Remodeling',
    budgetRange: '$300k - $500k',
    timeline: 'Immediate',
    permitStatus: 'Yes, permits approved',
    hasPlans: 'Yes, ready',
    description: 'Complete interior remodel and rear addition per approved plans. Framing, HVAC, plumbing, electrical, and concrete scopes are outlined in details.',
    bestTime: 'Morning',
    contactMethod: 'Email',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    status: 'Consultation Scheduled',
    aiSummary: 'Client Robert Vance is requesting a Full House Remodeling project at 3229 La Clede Ave. Budget is $300k-$500k, timeline is Immediate. Permits and plans are ready.',
    leadScore: 96,
    urgency: 'High',
    suggestedAction: 'IMMEDIATE OUTREACH: Set up on-site meeting to confirm framing/concrete access.',
    followUpEmail: '',
    notes: 'Consultation scheduled for next Tuesday at 10 AM on site.',
    uploadedFiles: ['laclede_plans.pdf', 'engineering_specs.pdf']
  },
  {
    id: 'lead-3',
    name: 'Elena Rostova',
    phone: '(323) 555-0988',
    email: 'elena.rostov@outlook.com',
    address: '742 N Kings Rd, West Hollywood, CA 90069',
    projectType: 'ADU / JADU Construction',
    budgetRange: '$100k - $300k',
    timeline: '3 months',
    permitStatus: 'In plan check',
    hasPlans: 'Yes, ready',
    description: 'Detached 2-story ADU in West Hollywood. Foundation and utilities need trenching from the front house. Framing and envelope finishes are high quality.',
    bestTime: 'Anytime',
    contactMethod: 'Email',
    createdAt: new Date(Date.now() - 3600000 * 24 * 5).toISOString(), // 5 days ago
    status: 'Estimate Needed',
    aiSummary: 'Client Elena Rostova wants a detached 2-story ADU in West Hollywood. Plans are in plan check, ready to construct in 3 months. Budget is $100k-$300k.',
    leadScore: 78,
    urgency: 'Medium',
    suggestedAction: 'Prepare preliminary cost breakdown based on structural plans. Send fee estimate.',
    followUpEmail: '',
    notes: 'Waiting on client to send updated architectural drawings with soil reports.',
    uploadedFiles: ['adu_drawings_v2.pdf']
  }
];

export async function saveLead(lead: LeadData): Promise<LeadRecord> {
  const aiResult = generateLeadSummaryAndScore(lead);
  
  const record: LeadRecord = {
    ...lead,
    id: 'lead-' + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
    status: 'New',
    aiSummary: aiResult.summary,
    leadScore: aiResult.score,
    urgency: aiResult.urgency,
    suggestedAction: aiResult.suggestedAction,
    followUpEmail: aiResult.followUpEmail,
    notes: '',
    uploadedFiles: lead.uploadedFiles || []
  };

  if (typeof window !== 'undefined') {
    const list = safeLocalStorage.getParsedItem<LeadRecord[]>('division_leads', [...MOCK_LEADS]);
    list.unshift(record);
    safeLocalStorage.setItem('division_leads', JSON.stringify(list));
  }
  
  return record;
}

export async function getLeads(): Promise<LeadRecord[]> {
  if (typeof window !== 'undefined') {
    const existing = safeLocalStorage.getItem('division_leads');
    if (existing) {
      return safeLocalStorage.getParsedItem<LeadRecord[]>('division_leads', [...MOCK_LEADS]);
    }
    safeLocalStorage.setItem('division_leads', JSON.stringify(MOCK_LEADS));
  }
  return MOCK_LEADS;
}

export async function updateLead(updatedLead: LeadRecord): Promise<void> {
  if (typeof window !== 'undefined') {
    const list = safeLocalStorage.getParsedItem<LeadRecord[]>('division_leads', [...MOCK_LEADS]);
    const index = list.findIndex((l: LeadRecord) => l.id === updatedLead.id);
    if (index !== -1) {
      list[index] = updatedLead;
    } else {
      list.push(updatedLead);
    }
    safeLocalStorage.setItem('division_leads', JSON.stringify(list));
  }
}

export async function deleteLead(leadId: string): Promise<void> {
  if (typeof window !== 'undefined') {
    const list = safeLocalStorage.getParsedItem<LeadRecord[]>('division_leads', [...MOCK_LEADS]);
    const filtered = list.filter((l: LeadRecord) => l.id !== leadId);
    safeLocalStorage.setItem('division_leads', JSON.stringify(filtered));
  }
}

export async function resetLeads(): Promise<LeadRecord[]> {
  if (typeof window !== 'undefined') {
    safeLocalStorage.setItem('division_leads', JSON.stringify(MOCK_LEADS));
  }
  return MOCK_LEADS;
}
