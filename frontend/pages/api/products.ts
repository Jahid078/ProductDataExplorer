import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  try {
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';
    const r = await fetch(base + '/api/products');
    const json = await r.json();
    res.status(200).json(json);
  } catch (e) {
    res.status(200).json([{ id:1, title:'Sample Book', price:'299', currency:'INR', image_url:'/images/sample.jpg' }]);
  }
}
