import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  // Proxy to backend if available
  try {
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
    const r = await fetch(base + '/api/navigation');
    const json = await r.json();
    res.status(200).json(json);
  } catch (e) {
    // Fallback seed
    res.status(200).json([{ id:1, title: 'Books', slug: 'books' }]);
  }
}
