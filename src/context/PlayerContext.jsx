import { createContext, useContext, useState } from 'react'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }){
  const [current, setCurrent] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  function playTrack(track){
    setCurrent(track)
    setIsPlaying(true)
  }
  function togglePlay(){
    setIsPlaying(p => !p)
  }

  return (
    <PlayerContext.Provider value={{ current, isPlaying, playTrack, togglePlay }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer(){
  const ctx = useContext(PlayerContext)
  if(!ctx) throw new Error('usePlayer debe usarse dentro de <PlayerProvider/>')
  return ctx
}
