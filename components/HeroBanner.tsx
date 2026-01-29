"use client"

import { Play } from "lucide-react"

export default function HeroBanner() {
  return (
    <div className="relative w-full h-96 md:h-[500px] bg-gradient-to-br from-gray-900 via-black to-black overflow-hidden group">
      {/* Background Image Placeholder */}
      <div
        className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-500"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #d4af37 0%, #1a1a1a 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-end p-8 md:p-12">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Eng Oxirgi Mavsum
          </h1>
          <p className="text-gray-300 text-lg max-w-lg">
            Eng so'nggi anime va dramalarning eng qiziq qismlarini tomosha qiling
          </p>
          <div className="flex gap-4 pt-4">
            <button className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg transition-colors">
              <Play size={20} />
              Ko'rish
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
              Ma'lumot
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
