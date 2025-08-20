import { useState } from 'react'
import { tracks } from '../data/tracks.js'
import TrackCard from '../components/TrackCard.jsx'

export default function Playlists(){
  const [name, setName] = useState('Mi primera playlist')
  const [list, setList] = useState(tracks.slice(0,4))

  function shuffle(){
    const copy = [...tracks]
    copy.sort(()=> Math.random() - 0.5)
    setList(copy.slice(0,6))
  }

  return (
    <div className="card" style={{display:'grid', gap:12}}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap'}}>
        <h2 style={{margin:0}}>Playlists</h2>
        <div style={{display:'flex', gap:8}}>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} style={{maxWidth:220}}/>
          <button className="btn" onClick={shuffle}>Aleatorizar</button>
        </div>
      </div>

      <h3 style={{margin:'8px 0'}}>{name}</h3>
      <div className="grid">
        {list.map(t => <TrackCard key={t.id} track={t}/>)}
      </div>
    </div>
  )
}
