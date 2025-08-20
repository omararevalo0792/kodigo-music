import { usePlayer } from '../context/PlayerContext.jsx'

export default function Player(){
  const { current, isPlaying, togglePlay } = usePlayer()

  return (
    <div className="card" style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12}}>
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <img src={current?.cover ?? '/covers/cover1.svg'} width={48} height={48} style={{borderRadius:12}} alt="portada"/>
        <div>
          <div style={{fontWeight:600}}>{current?.title ?? 'Elige una canción'}</div>
          <div style={{opacity:.8, fontSize:14}}>{current?.artist ?? '—'}</div>
        </div>
      </div>
      <button className="btn" onClick={togglePlay} disabled={!current}>
        {isPlaying ? '⏸ Pausar' : '▶️ Reproducir'}
      </button>
    </div>
  )
}
