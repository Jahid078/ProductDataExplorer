import useSWR from 'swr'
import { useRouter } from 'next/router'

const fetcher = (url:string)=> fetch(url).then(r=>r.json())

export default function ProductPage(){
  const router = useRouter()
  const { id } = router.query
  const { data } = useSWR(id ? `/api/product/${id}` : null, fetcher)

  if(!data) return <div className="p-6">Loading...</div>

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">{data.title}</h1>
      <p className="mt-2">{data.price} {data.currency}</p>
      <section className="mt-4">
        <h2 className="font-semibold">Description</h2>
        <p>{data.description || 'No description yet.'}</p>
      </section>
    </main>
  )
}
