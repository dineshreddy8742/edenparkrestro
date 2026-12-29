import { getStore } from '@netlify/blobs';

/**
 * Guest reviews shared by every visitor.
 * Each review is one small file in Netlify's built-in storage (no database, no keys to set up).
 * GET returns the newest reviews, POST adds one.
 */
const NEWEST = 30;
const DINING = ['Family Dinner', 'Highway Stopover', 'Celebration / Party', 'Weekend Outing'];

const reply = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';

export default async (req: Request) => {
  const store = getStore({ name: 'reviews', consistency: 'strong' });

  if (req.method === 'GET') {
    const { blobs } = await store.list();
    // Keys start with the time, so sorting them sorts the reviews.
    const keys = blobs.map((b) => b.key).sort().reverse().slice(0, NEWEST);
    const reviews = await Promise.all(keys.map((key) => store.get(key, { type: 'json' })));
    return reply(reviews.filter(Boolean));
  }

  if (req.method !== 'POST') return reply({ error: 'Not allowed' }, 405);

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return reply({ error: 'Please fill in the review.' }, 400);
  // Hidden field that only bots fill in.
  if (body.website) return reply({ error: 'Please try again.' }, 400);

  const userName = text(body.userName, 40);
  const comment = text(body.comment, 500);
  const rating = Number(body.rating);
  if (!userName) return reply({ error: 'Please enter your name.' }, 400);
  if (comment.length < 10) return reply({ error: 'Please write at least 10 characters.' }, 400);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return reply({ error: 'Please choose 1 to 5 stars.' }, 400);
  const userLocation = text(body.userLocation, 40);
  const favoriteDish = text(body.favoriteDish, 60);
  if (/https?:|www\./i.test([userName, userLocation, favoriteDish, comment].join(' '))) {
    return reply({ error: 'Please remove links from your review.' }, 400);
  }

  const now = new Date().toISOString();
  const review = {
    id: `${now}_${crypto.randomUUID().slice(0, 8)}`,
    userName,
    userLocation,
    rating,
    diningType: DINING.includes(body.diningType) ? body.diningType : DINING[0],
    favoriteDish,
    comment,
    date: now,
    isVerified: false,
  };
  await store.setJSON(review.id, review);
  return reply(review, 201);
};

export const config = {
  path: '/api/reviews',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
