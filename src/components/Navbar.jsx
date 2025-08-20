import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  function onSubmit(e){
    e.preventDefault()
    navigate(`/search?q=${encodeURIComponent(q)}`)
    setOpen(false)
  }

  return (
    <header style={{width:'100%'}}>
      <div className="nav-inner">
        <div className="brand">
          <span className="dot"></span>
          <span>Kodigo Music</span>
        </div>

        <nav className="menu">
          <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Inicio</NavLink>
          <NavLink to="/search" className={({isActive}) => isActive ? 'active' : ''}>Buscar</NavLink>
          <NavLink to="/playlists" className={({isActive}) => isActive ? 'active' : ''}>Playlists</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>Acerca</NavLink>
          <NavLink to="/login" className={({isActive}) => isActive ? 'active' : ''}>Ingresar</NavLink>
        </nav>

        <form onSubmit={onSubmit} style={{display:'flex', gap:8, alignItems:'center'}}>
          <input className="input" placeholder="Buscar canciones..." value={q} onChange={e=>setQ(e.target.value)} style={{width:220}}/>
          <button className="btn" type="submit">Buscar</button>
        </form>

        <button className="btn mobile-toggle" onClick={()=>setOpen(v=>!v)} aria-label="Abrir menú">
          ☰
        </button>
      </div>

      <div className={open ? 'mobile-drawer open container' : 'mobile-drawer container'} onClick={()=>setOpen(false)}>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/search">Buscar</NavLink>
        <NavLink to="/playlists">Playlists</NavLink>
        <NavLink to="/about">Acerca</NavLink>
        <NavLink to="/login">Ingresar</NavLink>
        <form onSubmit={onSubmit} style={{display:'flex', gap:8, alignItems:'center', marginTop:12}}>
          <input className="input" placeholder="Buscar canciones..." value={q} onChange={e=>setQ(e.target.value)}/>
          <button className="btn" type="submit">Buscar</button>
        </form>
      </div>
    </header>
  )
}
