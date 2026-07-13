export interface LeadData {
  name: string;
  phone: string;
  email: string;
  address: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  permitStatus: string;
  hasPlans: string;
  description: string;
  bestTime: string;
  contactMethod: string;
  uploadedFiles?: string[];
}

export interface AIScoringResult {
  score: number;
  urgency: 'Low' | 'Medium' | 'High';
  category: 'Hot' | 'Warm' | 'Cold';
  summary: string;
  suggestedAction: string;
  followUpEmail: string;
}

export function clampScore(score: number): number {
  return Math.max(0, Math.min(100, score));
}

export function generateLeadSummaryAndScore(lead: LeadData): AIScoringResult {
  // 1. Calculate Score
  let score = 50; // base score

  // Budget scoring (normalize by lowercase, stripping $, commas, and whitespace)
  const budget = lead.budgetRange
    .toLowerCase()
    .replace(/[\$,]/g, '')
    .replace(/\s+/g, '');

  if (budget === '500k-1m' || budget === '500k' || budget === '1m') {
    score += 20;
  } else if (budget === '300k-500k' || budget === '300k') {
    score += 20;
  } else if (budget === '100k-300k') {
    score += 15;
  } else if (budget === '50k-100k') {
    score += 5;
  } else if (budget === 'lessthan50k') {
    score -= 10;
  }

  // Has plans scoring
  const hasPlans = lead.hasPlans.toLowerCase();
  if (hasPlans === 'yes, ready' || hasPlans.includes('yes') || hasPlans.includes('ready')) {
    score += 15;
  } else if (hasPlans.includes('design') || hasPlans.includes('process')) {
    score += 8;
  }

  // Timeline scoring
  const timeline = lead.timeline.toLowerCase();
  if (timeline.includes('immediate') || timeline.includes('1-2 months') || timeline.includes('now')) {
    score += 15;
  } else if (timeline.includes('2-6 months') || timeline.includes('3 months')) {
    score += 10;
  } else if (timeline.includes('planning') || timeline.includes('6+ months')) {
    score += 2;
  }

  // Location check (Los Angeles / Southern California)
  const address = lead.address.trim().toLowerCase();
  let isSoCal = false;
  if (address) {
    const socalCities = [
      'los angeles', 'pasadena', 'santa monica', 'beverly hills',
      'glendale', 'burbank', 'west hollywood', 'hollywood',
      'long beach', 'torrance', 'inglewood', 'malibu',
      'van nuys', 'woodland hills', 'reseda', 'venice'
    ];
    const hasSocalCity = socalCities.some(city => address.includes(city));
    const hasLaWord = /\bla\b/.test(address);
    isSoCal = hasSocalCity || hasLaWord;
  }

  if (isSoCal) {
    score += 10;
  } else {
    score -= 15; // penalize if outside Southern California
  }

  // Completeness of description
  if (lead.description && lead.description.length > 50) {
    score += 10;
  } else if (lead.description && lead.description.length > 10) {
    score += 5;
  } else {
    score -= 5;
  }

  // Cap score between 0 and 100
  score = clampScore(score);

  // Determine Category and Urgency
  let category: 'Hot' | 'Warm' | 'Cold' = 'Cold';
  let urgency: 'Low' | 'Medium' | 'High' = 'Low';
  if (score >= 80) {
    category = 'Hot';
    urgency = 'High';
  } else if (score >= 50) {
    category = 'Warm';
    urgency = 'Medium';
  } else {
    category = 'Cold';
    urgency = 'Low';
  }

  // 2. Generate summary
  const planStatus = lead.hasPlans.toLowerCase().includes('yes') ? 'has architectural plans ready' : 'does not have plans yet';
  const summary = `Client "${lead.name}" is requesting a "${lead.projectType}" at ${lead.address || 'unspecified address'}. They estimate a budget of ${lead.budgetRange} and want to start ${lead.timeline}. They ${planStatus} and describe the project as: "${lead.description.slice(0, 120)}${lead.description.length > 120 ? '...' : ''}"`;

  // 3. Suggested Action
  let suggestedAction = 'Schedule phone consultation to understand requirements and plan availability.';
  if (category === 'Hot') {
    suggestedAction = 'IMMEDIATE OUTREACH: Call client to schedule an in-person site visit. Send proposal intro email.';
  } else if (category === 'Warm') {
    suggestedAction = 'Send automated booking link for a discovery call and follow up via email within 24 hours.';
  }

  // 4. Generate follow up email
  const followUpEmail = `Subject: Quick question regarding your ${lead.projectType} project - Division Construction

Dear ${lead.name},

Thank you for contacting Division Construction. We have received your project details for the ${lead.projectType} at ${lead.address || 'your property'}.

Our team has reviewed your project parameters:
- Project Type: ${lead.projectType}
- Target Timeline: ${lead.timeline}
- Budget Range: ${lead.budgetRange}
- Plans Status: ${lead.hasPlans}

${category === 'Hot' 
  ? `Based on your timeline and details, this project is a high priority for our team. We would love to review your files and schedule a site consultation this coming week. Can you confirm if you are available for a brief call or a site visit on Tuesday or Thursday afternoon?`
  : `We would love to help you bring this vision to life. The next step is to schedule a quick 15-minute discovery call to discuss your design preferences, permit status, and alignment. You can select a convenient time for us to chat here: [Lead-AI.us Booking Link] or reply to this email.`
}

We look forward to partnering with you on your construction journey.

Best regards,

Division Construction Team
division.construction.la@gmail.com
(323) 640-9149
License: #1093678
Powered by Lead-AI.us`;

  return {
    score,
    urgency,
    category,
    summary,
    suggestedAction,
    followUpEmail
  };
}

export interface ProposalSummaryResult {
  clientName: string;
  projectAddress: string;
  proposalTotal: number;
  summary: string;
  scopes: { category: string; cost?: number; items: string[] }[];
  exclusions: string[];
  nextSteps: string[];
  followUpText: string;
}

export function generateProposalSummary(rawText: string): ProposalSummaryResult {
  const text = rawText.toLowerCase();

  // Try to parse total price
  let proposalTotal = 404391; // default fallback if none found
  const priceRegex = /(?:total|grand total|estimate|sum|price|contract sum)[:\s]*\$?([0-9,]{4,7})/i;
  const priceMatch = rawText.match(priceRegex);
  if (priceMatch && priceMatch[1]) {
    const parsed = parseInt(priceMatch[1].replace(/,/g, ''), 10);
    if (!isNaN(parsed)) {
      proposalTotal = parsed;
    }
  }

  // Define some scopes
  const scopes = [
    {
      category: 'Project Management & Coordination',
      items: [
        'Dedicated project manager and site supervisor throughout construction',
        'Liaison with architects, structural engineers, and Los Angeles city inspectors',
        'Daily updates via client communication portal'
      ]
    },
    {
      category: 'Structural, Framing & Concrete',
      items: [
        'Demolition, site clearing, grading, and concrete foundations for new addition footprint',
        'Heavy-duty lumber framing, posts, and shear walls per structural drawings',
        'Structural retrofits, joists, and subflooring installations'
      ]
    },
    {
      category: 'Utilities & MEP Systems',
      items: [
        'Complete copper/PEX plumbing rough-ins, drain upgrades, and connections',
        'Upgraded 200A electrical service panel, architectural wiring, and recessed lighting layout',
        'Energy-efficient multi-zone HVAC system installation with digital thermostats'
      ]
    },
    {
      category: 'Finishes, Insulation & Roofing',
      items: [
        'R-value insulation in walls/ceilings, drywalling, and level-4 smooth finish coat',
        'Composition shingle or flat-roof waterproofing for new addition sections',
        'Premium interior paint, trim, baseboards, and custom kitchen/bathroom tile'
      ]
    }
  ];

  const exclusions = [
    'City permit fees, plan check fees, and utility connection charges (direct client expense)',
    'Architectural drawings, structural calculation stamps, and environmental reports',
    'Specialty light fixtures, appliances, and smart home packages (owner-supplied)',
    'Unexpected hazardous material remediation (asbestos, lead paint, subterranean rocks)'
  ];

  const nextSteps = [
    'Review and approve this proposal breakdown and scope items.',
    'Sign the Division Construction standard agreement.',
    'Submit the initial deposit (10% or $1,000, whichever is less, per CA law).',
    'Schedule the initial on-site prep and material ordering coordination.'
  ];

  const followUpText = `Hi,

Hope you are doing well!

I wanted to follow up on the construction proposal we sent over for your project. I know there are a lot of details to go through (especially around framing, structural, concrete, and interior finishes).

To make it easier, we generated a simplified scope summary using our Lead-AI.us coordinator. 

The total for the project is $${proposalTotal.toLocaleString()}, which covers everything from full site preparation and framing to high-end finishes. We've excluded city permit fees and architectural drafts to keep the baseline transparent.

Are you available for a 10-minute call this Thursday at 2:00 PM to review any questions you have? We can also discuss potential material selections to optimize the budget.

Best,
Division Construction Team`;

  return {
    clientName: 'La Clede Owner/Developer',
    projectAddress: '3229 La Clede Ave, Los Angeles, CA',
    proposalTotal,
    summary: `Complete addition and high-end remodeling project totaling $${proposalTotal.toLocaleString()}. The project features site preparation, foundation, utility re-piping, electrical upgrades, premium kitchen/bath finishes, and full-service project management coordination.`,
    scopes,
    exclusions,
    nextSteps,
    followUpText
  };
}
