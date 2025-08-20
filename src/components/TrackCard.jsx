import { usePlayer } from '../context/PlayerContext.jsx'

export default function TrackCard({ track }){
  const { playTrack } = usePlayer()

  return (
    <div className="card" style={{display:'flex', flexDirection:'column', gap:10}}>
      <img src={track.cover} alt={track.title} style={{width:'100%', aspectRatio:'1/1', objectFit:'cover', borderRadius:12}}/>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:8}}>
        <div>
          <div style={{fontWeight:600}}>{track.title}</div>
          <div style={{opacity:.8, fontSize:14}}>{track.artist}</div>
        </div>
        <button className="btn" onClick={()=>playTrack(track)}>▶️</button>
      </div>
    </div>
  )
}
