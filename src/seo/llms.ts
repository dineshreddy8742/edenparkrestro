import { ADDRESS, BUSINESS, PRINTED, Q } from './facts';
import { PAGES, Page, SITE } from './site';

/** Plain-text summary of the business for AI assistants, served at /llms.txt. */
export const llmsText = () => `# ${BUSINESS.name}

> Family restaurant and sports turf in Chittoor, Andhra Pradesh, India, on the Bangalore–Tirupati Highway. Serves Andhra, North Indian, tandoori and Chinese food, with separate veg and non-veg kitchens.

- Address: ${ADDRESS}, India
- Phone: ${BUSINESS.phones.join(', ')}
- WhatsApp: ${BUSINESS.whatsapp}
- Restaurant hours: every day, 11:00 AM to 11:30 PM
- Turf hours: every day, 6:00 AM to 10:00 PM
- Seating: garden and AC hall
- Instagram: ${BUSINESS.instagram}

## Pages

${(Object.keys(PAGES) as Page[]).filter((p) => p !== 'notFound').map((p) => `- [${PAGES[p].title}](${SITE}${PAGES[p].path}): ${PAGES[p].description}`).join('\n')}

## Questions and answers

${Object.values(Q).map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

## Full menu, prices in Indian rupees

${PRINTED.map((g) => `### ${g.chapter}: ${g.name}\n\n${g.items.map(([n, p]) => `- ${n}: ₹${p}`).join('\n')}`).join('\n\n')}
`;
