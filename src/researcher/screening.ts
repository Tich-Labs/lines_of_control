// Shared screening rules and types

export type Person = {
  id: string;
  artist: string;
  country: string;
  platform: string;
  experience: string;
  status: string;
  notes: string;
  screening?: { comparable: string; activity2025: string; evidence: string[]; aiTraining: string };
  stage2?: string;
};
export type Case = {
  id: string;
  participant: string;
  title: string;
  status: string;
  evidence: string;
  owner: string;
};

export const flagsFor = (p: Person) => {
  const flags: { label: string; reason: string }[] = [];
  const has = (part: string) => p.experience.includes(part);
  if (p.screening?.comparable === 'Yes' && p.screening?.activity2025 === 'Yes') flags.push({ label: 'Layer 1 · Analytics candidate', reason: 'Reports 2025 platform activity and comparable political/non-political content on the same account.' });
  if (has('Moderation experience: Yes') || has('Moderation experience: Not sure')) flags.push({ label: 'Layer 2 · Incident lead', reason: 'Reports or suspects a moderation event; evidence is not yet verified.' });
  if (has('Self-censorship: Sometimes') || has('Self-censorship: Often') || has('Self-censorship: Always')) flags.push({ label: 'Qualitative interview lead', reason: 'Reports changing or withholding work; this is a self-report.' });
  if (p.screening?.aiTraining === 'Yes' || p.screening?.aiTraining === 'Not sure') flags.push({ label: 'Layer 4 · AI provenance lead', reason: 'Reports or is uncertain about AI training use; dataset searches are needed.' });
  if (p.screening?.evidence?.length) flags.push({ label: 'Evidence follow-up', reason: 'Potential supporting material: ' + p.screening.evidence.join(', ') + '. No evidence has been collected.' });
  return flags;
};
export const suggestedNext = (p:Person) => { const labels=flagsFor(p).map(f=>f.label); if(labels.some(x=>x.includes('Incident')))return 'Suggest researcher review · incident follow-up'; if(labels.some(x=>x.includes('Analytics')))return 'Suggest researcher review · analytics comparison'; if(labels.some(x=>x.includes('Qualitative')))return 'Suggest researcher review · interview lead'; if(labels.some(x=>x.includes('AI provenance')))return 'Suggest researcher review · AI provenance'; return 'Needs researcher review · insufficient screening signals'; };
