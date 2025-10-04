import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  try {
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
    const r = await fetch(base + '/api/products/' + id);
    const json = await r.json();
    res.status(200).json({ ...json, description: 'Fallback description from frontend proxy.'});
  } catch (e) {
    res.status(200).json({ id, title: 'Sample Book', price:'299', currency:'INR', description: 'Sample description.'});
  }
}
