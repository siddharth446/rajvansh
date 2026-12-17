import type { Brochure, CurrencyCode, InquiryRecord } from '../types/wedding';

const RATES: Record<CurrencyCode, number> = {
  INR: 1,
  USD: 1 / 84,
  GBP: 1 / 107,
};

export function formatCurrency(amountInr: number, currency: CurrencyCode): string {
  const converted = amountInr * RATES[currency];
  if (currency === 'INR') {
    const rounded = Math.round(converted / 1000) * 1000;
    return `₹${rounded.toLocaleString('en-IN')}`;
  }
  if (currency === 'USD') {
    const rounded = Math.round(converted / 100) * 100;
    return `$${rounded.toLocaleString('en-US')}`;
  }
  const rounded = Math.round(converted / 100) * 100;
  return `£${rounded.toLocaleString('en-GB')}`;
}

export function formatInrCompact(amountInr: number, currency: CurrencyCode): string {
  if (currency === 'INR') {
    if (amountInr >= 10000000) {
      return `₹${(amountInr / 10000000).toFixed(2).replace(/\.00$/, '')} Cr`;
    }
    if (amountInr >= 100000) {
      return `₹${(amountInr / 100000).toFixed(1).replace(/\.0$/, '')} L`;
    }
    return `₹${amountInr.toLocaleString('en-IN')}`;
  }
  return formatCurrency(amountInr, currency);
}

export function sqMToSqFt(sqM: number): number {
  return Math.round(sqM * 10.7639);
}

export function downloadBrochureFile(brochure: Brochure): void {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${brochure.title} — Rajvansh Cliff Hotels & Resorts</title>
<style>
  body { font-family: Georgia, serif; color: #0B1F3A; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.65; }
  .header { border-bottom: 2px solid #83611F; padding-bottom: 20px; margin-bottom: 28px; }
  .brand { font-size: 13px; letter-spacing: 2px; color: #83611F; font-family: sans-serif; }
  h1 { font-size: 34px; margin: 8px 0 6px; font-weight: 600; }
  .meta { font-family: sans-serif; font-size: 12px; color: #475569; }
  h2 { font-size: 20px; margin-top: 28px; border-bottom: 1px solid #E2E6EC; padding-bottom: 6px; }
  ul { font-family: sans-serif; font-size: 14px; color: #1E293B; }
  p { font-family: sans-serif; font-size: 14px; color: #334155; }
  .footer { margin-top: 48px; padding-top: 16px; border-top: 1px solid #CBD2DC; font-family: sans-serif; font-size: 12px; color: #64748B; }
</style>
</head>
<body>
  <div class="header">
    <div class="brand">RAJVANSH CLIFF HOTELS &amp; RESORTS · SOUTH GOA, INDIA</div>
    <h1>${brochure.title}</h1>
    <div class="meta">${brochure.subtitle} · ${brochure.pages} Pages Edition · ${brochure.language} · Updated ${brochure.updated}</div>
  </div>
  <h2>Key Highlights</h2>
  <ul>${brochure.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
  ${brochure.previewSections.map((s) => `<h2>${s.heading}</h2><p>${s.body}</p>`).join('')}
  <div class="footer">
    <strong>Wedding Concierge Desk:</strong> weddings@rajvanshcliff.in · +91 832 674 8800 · +91 98220 44190<br/>
    Cabo de Rama Coast, Canacona, South Goa 403702, India
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Rajvansh-Cliff-${brochure.id}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadInquirySummary(record: InquiryRecord): void {
  const lines = [
    'RAJVANSH CLIFF HOTELS & RESORTS — WEDDING PROPOSAL INQUIRY',
    '==========================================================',
    `Reference ID: ${record.refId}`,
    `Submitted On: ${record.submittedAt}`,
    '',
    'CONTACT DETAILS',
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone}`,
    `City: ${record.city || 'Not specified'}`,
    '',
    'CELEBRATION DETAILS',
    `Preferred Date: ${record.weddingDate || 'Flexible'}`,
    `Duration: ${record.nights}`,
    `Estimated Guests: ${record.guests}`,
    `Ceremony Style: ${record.tradition}`,
    `Preferred Venue: ${record.preferredVenue || 'Open to recommendation'}`,
    `Package Interest: ${record.selectedPackage || 'Bespoke Proposal'}`,
    record.selectedOffer ? `Applied Offer: ${record.selectedOffer}` : '',
    `Budget Range: ${record.budgetRange}`,
    record.estimateSummary ? `Estimator Summary: ${record.estimateSummary}` : '',
    '',
    record.shortlist.length
      ? `SHORTLISTED ITEMS\n${record.shortlist.map((s) => `- [${s.kind}] ${s.name} (${s.meta})`).join('\n')}`
      : 'SHORTLISTED ITEMS\nNone attached',
    '',
    `NOTES\n${record.notes || 'None provided'}`,
    '',
    '----------------------------------------------------------',
    'Wedding Concierge Desk: weddings@rajvanshcliff.in | +91 832 674 8800',
    'Cabo de Rama Coast, Canacona, South Goa 403702, India',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${record.refId}-Rajvansh-Cliff-Inquiry.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
