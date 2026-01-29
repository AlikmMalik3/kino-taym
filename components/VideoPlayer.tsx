"use client"

import { useRef, useState } from "react"
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react"

interface VideoPlayerProps {
  isPremium?: boolean
  isLocked?: boolean
}

export default function VideoPlayer({ isPremium = false, isLocked = false }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen()
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setProgress(
        (videoRef.current.currentTime / videoRef.current.duration) * 100
      )
    }
  }

  if (isLocked && isPremium) {
    return (
      <div className="relative w-full h-96 md:h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-yellow-500 text-6xl">🔒</div>
          <h2 className="text-2xl font-bold text-white">Premium Kontenti</h2>
          <p className="text-gray-400">
            Bu kontentni ko'rish uchun premium obunaga ehtiyoj
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-lg transition-colors mt-6">
            Obuna Sotib Olish
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full bg-black h-96 md:h-screen group">
      <video
        ref={videoRef}
        className="w-full h-full"
        onTimeUpdate={handleTimeUpdate}
      />

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="bg-gray-700 h-1 rounded-full overflow-hidden cursor-pointer group/progress">
            <div
              className="bg-yellow-500 h-full transition-all duration-100 group-hover/progress:h-2"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="p-2 hover:bg-yellow-500 hover:text-black rounded transition-colors text-white"
            >
              {isPlaying ? (
                <Pause size={20} />
              ) : (
                <Play size={20} fill="currentColor" />
              )}
            </button>

            <button
              onClick={toggleMute}
              className="p-2 hover:bg-yellow-500 hover:text-black rounded transition-colors text-white"
            >
              {isMuted ? (
                <VolumeX size={20} />
              ) : (
                <Volume2 size={20} />
              )}
            </button>
          </div>

          <button
            onClick={handleFullscreen}
            className="p-2 hover:bg-yellow-500 hover:text-black rounded transition-colors text-white"
          >
            <Maximize size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
