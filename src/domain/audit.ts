export type MessageSet = { adHeadline: string; adBody: string; adCta: string; pageHeadline: string; pageBody: string; pageCta: string; audience: string; offer: string };
export type AuditResult = { score: number; keywordMatch: number; ctaMatch: boolean; audienceMatch: boolean; offerMatch: boolean; sharedTerms: string[]; missingOnPage: string[]; findings: Array<{ label: string; status: 'Strong' | 'Review' | 'Missing'; detail: string }> };
const stop = new Set(['the','and','for','with','your','you','our','that','this','from','into','are','get','a','an','to','of','in','on','is','we']);
const tokens = (value: string) => [...new Set(value.toLowerCase().replace(/[^a-z0-9äöüß]+/g, ' ').split(/\s+/).filter(word => word.length > 2 && !stop.has(word)))];

export function auditMessages(input: MessageSet): AuditResult {
  const adTerms = tokens(`${input.adHeadline} ${input.adBody} ${input.offer} ${input.audience}`);
  const pageTerms = tokens(`${input.pageHeadline} ${input.pageBody}`);
  const sharedTerms = adTerms.filter(term => pageTerms.includes(term));
  const missingOnPage = adTerms.filter(term => !pageTerms.includes(term)).slice(0, 8);
  const keywordMatch = Math.round(sharedTerms.length / Math.max(1, adTerms.length) * 100);
  const normalize = (value: string) => tokens(value).join(' ');
  const ctaMatch = Boolean(normalize(input.adCta) && normalize(input.adCta) === normalize(input.pageCta));
  const audienceMatch = tokens(input.audience).some(term => pageTerms.includes(term));
  const offerMatch = tokens(input.offer).some(term => pageTerms.includes(term));
  const score = Math.min(100, Math.round(keywordMatch * .55 + Number(ctaMatch) * 15 + Number(audienceMatch) * 15 + Number(offerMatch) * 15));
  return { score, keywordMatch, ctaMatch, audienceMatch, offerMatch, sharedTerms, missingOnPage, findings: [
    { label: 'Message continuity', status: keywordMatch >= 55 ? 'Strong' : keywordMatch >= 30 ? 'Review' : 'Missing', detail: `${keywordMatch}% of the important advertisement language appears on the landing page.` },
    { label: 'Call to action', status: ctaMatch ? 'Strong' : input.pageCta.trim() ? 'Review' : 'Missing', detail: ctaMatch ? 'The primary calls to action match.' : 'Use one consistent action from advertisement click to landing-page conversion.' },
    { label: 'Audience recognition', status: audienceMatch ? 'Strong' : 'Missing', detail: audienceMatch ? 'The page repeats audience language from the campaign.' : 'The intended audience is not clearly recognizable on the page.' },
    { label: 'Offer clarity', status: offerMatch ? 'Strong' : 'Missing', detail: offerMatch ? 'The advertised offer is visible on the page.' : 'The advertised offer is not repeated clearly on the landing page.' },
  ] };
}
