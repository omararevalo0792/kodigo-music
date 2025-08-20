import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import TrackCard from '../components/TrackCard.jsx'
import { tracks } from '../data/tracks.js'

export default function Search(){
  const [params] = useSearchParams()
  const initial = params.get('q') ?? ''
  const [q, setQ] = useState(initial)

  useEffect(()=>{ setQ(initial) }, [initial])

  const results = useMemo(()=>{
    const s = q.trim().toLowerCase()
    if(!s) return tracks
    return tracks.filter(t =>
      t.title.toLowerCase().includes(s) ||
      t.artist.toLowerCase().includes(s) ||
      t.album.toLowerCase().includes(s)
    )
  }, [q])

  return (
    <div className="card">
      <h2>Buscar</h2>
      <input className="input" value={q} onChange={e=>setQ(e.target.value)} placeholder="Busca por título, artista o álbum..."/>
      <p style={{opacity:.8, marginTop:8}}>{results.length} resultado(s)</p>
      <div className="grid">
        {results.map(t => <TrackCard key={t.id} track={t}/>)}
      </div>
    </div>
  )
}
