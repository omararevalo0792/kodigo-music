import TrackCard from '../components/TrackCard.jsx'
import { tracks } from '../data/tracks.js'

export default function Home(){
  return (
    <div style={{display:'grid', gap:24}}>
      <section className="hero">
        <div className="card">
          <h1 style={{marginTop:0, fontSize:38, lineHeight:1.1}}>Kodigo Music 🎧</h1>
          <p style={{opacity:.9}}>
            Una SPA ligera inspirada en plataformas líderes como Spotify, Deezer y Apple Music.
            Explora playlists, busca canciones y reproduce demos locales.
          </p>
          <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
            <a className="btn" href="/search">🔎 Buscar música</a>
            <a className="btn" href="/login">🔐 Ingresar</a>
          </div>
        </div>
        <div className="card" style={{display:'grid', placeItems:'center'}}>
          <img src="/covers/cover2.svg" alt="cover" style={{width:'100%', maxWidth:360, borderRadius:16}}/>
        </div>
      </section>

      <section>
        <h2>Recomendadas</h2>
        <div className="grid">
          {tracks.slice(0,8).map(t => <TrackCard key={t.id} track={t}/>)}
        </div>
      </section>
    </div>
  )
}
