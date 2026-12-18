"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const userPausedRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [volume, setVolume] = useState(0.5)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.5

    const tryPlay = () => {
      if (userPausedRef.current) return
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          cleanupUnlock()
        })
        .catch(() => {
          // Il browser attende la prima interazione (es. clic su "Entra nel sogno")
        })
    }

    const cleanupUnlock = () => {
      window.removeEventListener("pointerdown", tryPlay)
      window.removeEventListener("keydown", tryPlay)
      window.removeEventListener("touchstart", tryPlay)
    }

    tryPlay()
    window.addEventListener("pointerdown", tryPlay, { passive: true })
    window.addEventListener("keydown", tryPlay, { passive: true })
    window.addEventListener("touchstart", tryPlay, { passive: true })

    return () => {
      cleanupUnlock()
    }
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      userPausedRef.current = true
      audio.pause()
      setIsPlaying(false)
    } else {
      userPausedRef.current = false
      audio.volume = volume
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.warn("Riproduzione audio bloccata dal browser:", err))
    }
  }

  return (
    <>
      <audio ref={audioRef} autoPlay loop preload="auto">
        <source src="/assets/beecoop-inno.mp3" type="audio/mpeg" />
      </audio>

      <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-amber-400/50 bg-stone-900/90 p-1.5 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={toggleMusic}
          role="switch"
          aria-checked={isPlaying}
          aria-label={isPlaying ? "Disattiva musica di sottofondo" : "Attiva musica di sottofondo"}
          className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
            isPlaying
              ? "bg-amber-500 text-stone-950"
              : "bg-transparent text-amber-100 hover:bg-white/10"
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4 animate-pulse shrink-0" />
          ) : (
            <VolumeX className="h-4 w-4 text-amber-300 shrink-0" />
          )}
          <span className="hidden sm:inline">{isPlaying ? "ON" : "OFF"}</span>
        </button>

        {/* Cursore volume (default 50%, regolabile fino al 100%) */}
        {isPlaying && (
          <div className="flex items-center gap-2 pr-3 pl-1">
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume musica"
              className="h-1.5 w-16 sm:w-20 cursor-pointer accent-amber-400"
            />
            <span className="text-[10px] font-semibold text-amber-200 w-7 text-right tabular-nums">
              {Math.round(volume * 100)}%
            </span>
          </div>
        )}
      </div>
    </>
  )
}
