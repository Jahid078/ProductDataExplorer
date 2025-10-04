import useSWR from 'swr'
import { useRouter } from 'next/router'
import Link from 'next/link'

const fetcher = (url:string)=> fetch(url).then(r=>r.json())

export default function Category(){
  const router = useRouter()
  const { slug } = router.query
  const { data } = useSWR(slug ? `/api/products?category=${slug}` : null, fetcher, { fallbackData: [] })

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Category: {slug}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {data.map((p:any)=>(
          <Link key={p.id} href={`/product/${p.id}`}>
            <a className="border p-3 rounded">
              <img src={p.image_url || '/images/sample.jpg'} alt={p.title} className="h-40 w-full object-contain"/>
              <h3 className="mt-2 font-semibold">{p.title}</h3>
              <p className="text-sm">{p.price} {p.currency}</p>
            </a>
          </Link>
        ))}
      </div>
    </main>
  )
}
