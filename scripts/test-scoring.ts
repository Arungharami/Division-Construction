import test from 'node:test';
import assert from 'node:assert/strict';
import { 
  generateLeadSummaryAndScore, 
  generateProposalSummary, 
  clampScore, 
  LeadData 
} from '../src/lib/ai';

test('Lead Qualification Engine - Scoring Rules & Urgency Buckets', async (t) => {
  
  await t.test('Hot Lead: Base score & Southern California high-priority lead matches', () => {
    const lead: LeadData = {
      name: 'Sarah Jenkins',
      phone: '(310) 555-0192',
      email: 'sarah.j@gmail.com',
      address: '1428 Genesee Ave, Los Angeles, CA 90046',
      projectType: 'Home Additions',
      budgetRange: '$300k - $500k', // +20 points
      timeline: '1-2 months', // +15 points
      permitStatus: 'No, need permit support',
      hasPlans: 'No plans yet', // +0 points
      description: 'Looking to add a 600 sq ft master suite addition in the backyard, plus remodel the existing kitchen.', // >50 chars: +10 points
      bestTime: 'Afternoon',
      contactMethod: 'Phone'
    };

    const result = generateLeadSummaryAndScore(lead);
    
    // Calculations:
    // Base: 50
    // Budget: +20 -> 70
    // Plans: +0 -> 70
    // Timeline: +15 -> 85
    // Location (Los Angeles): +10 -> 95
    // Description length (>50): +10 -> 105 -> clamped to 100
    assert.equal(result.score, 100);
    assert.equal(result.category, 'Hot');
    assert.equal(result.urgency, 'High');
    assert.match(result.summary, /Sarah Jenkins/);
    assert.match(result.suggestedAction, /IMMEDIATE OUTREACH/);
  });

  await t.test('Warm Lead with moderate parameters (score 50-79)', () => {
    const lead: LeadData = {
      name: 'Moderate Client',
      phone: '(818) 555-1234',
      email: 'moderate@example.com',
      address: 'Glendale, CA', // Glendale is in SoCal allowed list -> +10 points
      projectType: 'Kitchen Remodeling',
      budgetRange: '$50k - $100k', // +5 points
      timeline: 'Planning / 6+ months', // +2 points
      permitStatus: 'No, need permit support',
      hasPlans: 'No plans yet', // +0 points
      description: 'Kitchen overhaul.', // length 17 chars: +5 points
      bestTime: 'Anytime',
      contactMethod: 'Email'
    };

    const result = generateLeadSummaryAndScore(lead);
    
    // Calculations:
    // Base: 50
    // Budget: +5 -> 55
    // Plans: +0 -> 55
    // Timeline: +2 -> 57
    // Location (Glendale): +10 -> 67
    // Description length (17 chars): +5 -> 72
    assert.ok(result.score >= 50);
    assert.ok(result.score < 80);
    assert.equal(result.category, 'Warm');
    assert.equal(result.urgency, 'Medium');
  });

  await t.test('Cold Lead: Out of boundary penalties', () => {
    const lead: LeadData = {
      name: 'Out of Area Client',
      phone: '(503) 555-9988',
      email: 'pdx@example.com',
      address: 'Portland, Oregon', // Outside SoCal: -15 points
      projectType: 'Bathroom Remodeling',
      budgetRange: 'Less than $50k', // -10 points
      timeline: 'Planning / 6+ months', // +2 points
      permitStatus: 'No, need permit support',
      hasPlans: 'No plans yet', // +0 points
      description: 'Small fix.', // < 10 chars (Wait, "Small fix." is 10 chars, not > 10, so -5 points)
      bestTime: 'Morning',
      contactMethod: 'Text'
    };

    const result = generateLeadSummaryAndScore(lead);
    
    // Calculations:
    // Base: 50
    // Budget: -10 -> 40
    // Plans: +0 -> 40
    // Timeline: +2 -> 42
    // Location (Portland): -15 -> 27
    // Description length (10 chars): -5 -> 22
    assert.equal(result.score, 22);
    assert.equal(result.category, 'Cold');
    assert.equal(result.urgency, 'Low');
  });
});

test('Lead Qualification Engine - Location Matching Rules', async (t) => {
  const baseLead: LeadData = {
    name: 'Test Client',
    phone: '123',
    email: 'test@example.com',
    address: '',
    projectType: 'Other',
    budgetRange: '$100k - $300k', // +15 points
    timeline: 'Sometime next year', // +0 points
    permitStatus: 'No',
    hasPlans: 'No plans yet', // +0 points
    description: 'This is a long description to ensure description length points are awarded.', // >50 chars -> +10 points
    bestTime: 'Anytime',
    contactMethod: 'Email'
  };

  // Base score without location = 50 (base) + 15 (budget) + 10 (desc) = 75

  await t.test('Los Angeles receives the location bonus', () => {
    const lead = { ...baseLead, address: 'Los Angeles, CA' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 85); // 75 + 10 SoCal bonus
  });

  await t.test('Glendale receives the location bonus', () => {
    const lead = { ...baseLead, address: 'Glendale' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 85); // 75 + 10 SoCal bonus
  });

  await t.test('Portland, Oregon does not receive the location bonus', () => {
    const lead = { ...baseLead, address: 'Portland, Oregon' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 60); // 75 - 15 non-SoCal penalty
  });

  await t.test('Canada does not receive the location bonus', () => {
    const lead = { ...baseLead, address: 'Vancouver, Canada' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 60); // 75 - 15 non-SoCal penalty
  });

  await t.test('Sacramento, California does not receive the location bonus', () => {
    const lead = { ...baseLead, address: 'Sacramento, California' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 60); // 75 - 15 non-SoCal penalty
  });

  await t.test('Chicago does not receive the location bonus', () => {
    const lead = { ...baseLead, address: 'Chicago, IL' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 60); // 75 - 15 non-SoCal penalty
  });

  await t.test('An empty location does not receive the location bonus', () => {
    const lead = { ...baseLead, address: '   ' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 60); // 75 - 15 non-SoCal penalty
  });
});

test('Lead Qualification Engine - Budget Option Normalization', async (t) => {
  const baseLead: LeadData = {
    name: 'Test Client',
    phone: '123',
    email: 'test@example.com',
    address: 'Los Angeles', // SoCal -> +10 points
    projectType: 'Other',
    budgetRange: '', 
    timeline: 'Sometime next year', // +0 points
    permitStatus: 'No',
    hasPlans: 'No plans yet', // +0 points
    description: 'This is a long description to ensure description length points are awarded.', // >50 chars -> +10 points
    bestTime: 'Anytime',
    contactMethod: 'Email'
  };

  // Base score without budget = 50 (base) + 10 (location) + 10 (desc) = 70

  await t.test('Less than $50k budget option is correctly matched', () => {
    const lead = { ...baseLead, budgetRange: 'Less than $50k' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 60); // 70 - 10 penalty
  });

  await t.test('$50k - $100k budget option is correctly matched', () => {
    const lead = { ...baseLead, budgetRange: '$50k - $100k' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 75); // 70 + 5 bonus
  });

  await t.test('$100k - $300k budget option is correctly matched', () => {
    const lead = { ...baseLead, budgetRange: '$100k - $300k' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 85); // 70 + 15 bonus
  });

  await t.test('$300k - $500k budget option is correctly matched', () => {
    const lead = { ...baseLead, budgetRange: '$300k - $500k' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 90); // 70 + 20 bonus
  });

  await t.test('$500k - $1m budget option is correctly matched', () => {
    const lead = { ...baseLead, budgetRange: '$500k - $1m' };
    const result = generateLeadSummaryAndScore(lead);
    assert.equal(result.score, 90); // 70 + 20 bonus
  });
});

test('Lead Qualification Engine - Score Boundary Clamping', async (t) => {
  await t.test('clampScore handles negative scores correctly by returning 0', () => {
    assert.equal(clampScore(-10), 0);
    assert.equal(clampScore(-1), 0);
  });

  await t.test('clampScore leaves scores within boundaries unchanged', () => {
    assert.equal(clampScore(0), 0);
    assert.equal(clampScore(50), 50);
    assert.equal(clampScore(100), 100);
  });

  await t.test('clampScore handles scores above 100 correctly by returning 100', () => {
    assert.equal(clampScore(101), 100);
    assert.equal(clampScore(120), 100);
  });
});

test('Proposal Parser & Value Extraction', async (t) => {
  
  await t.test('Correctly extracts price figures from raw text', () => {
    const rawProposal = `
      DIVISION CONSTRUCTION ESTIMATE FOR BUILD
      Job location: 123 Main St, LA
      Contract Sum: $350,000
      Includes rough framing, sheetrock Level 4 smooth, and MEP plumbing connections.
    `;
    
    const result = generateProposalSummary(rawProposal);
    assert.equal(result.proposalTotal, 350000);
    assert.equal(result.clientName, 'La Clede Owner/Developer');
    assert.ok(result.scopes.length > 0);
    assert.ok(result.exclusions.length > 0);
  });

  await t.test('Uses fallback total price if no figure is found', () => {
    const rawProposal = `
      DIVISION CONSTRUCTION ESTIMATE FOR BUILD
      Scope covers general painting and light framing.
      Permits are excluded.
    `;
    
    const result = generateProposalSummary(rawProposal);
    assert.equal(result.proposalTotal, 404391); // Default fallback
  });
});
