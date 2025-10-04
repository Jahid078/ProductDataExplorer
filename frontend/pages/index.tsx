import useSWR from 'swr'
import Link from 'next/link'

const fetcher = (url:string) => fetch(url).then(r=>r.json())

export default function Home(){
  const { data } = useSWR('/api/navigation', fetcher, { fallbackData: [] })

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Product Data Explorer — Landing</h1>
      <section className="mt-4">
        <h2 className="text-lg font-semibold">Navigation</h2>
        <ul className="mt-2">
          {data.map((n:any)=>(
            <li key={n.id} className="mt-2">
              <Link href={`/category/${n.slug}`}><a className="underline text-blue-600">{n.title}</a></Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
