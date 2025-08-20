import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Player from './components/Player.jsx'
import Home from './pages/Home.jsx'
import Search from './pages/Search.jsx'
import Playlists from './pages/Playlists.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import { PlayerProvider } from './context/PlayerContext.jsx'

export default function App(){
  return (
    <PlayerProvider>
      <div className="nav">
        <div className="container nav-inner">
          <Navbar/>
        </div>
        <div className="mobile-drawer" id="mobile-drawer"></div>
      </div>

      <div className="container" style={{minHeight: 'calc(100vh - 180px)'}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/search" element={<Search/>} />
          <Route path="/playlists" element={<Playlists/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </div>

      <div className="player">
        <div className="container">
          <Player/>
        </div>
      </div>

      <div className="container">
        <Footer/>
      </div>
    </PlayerProvider>
  )
}
