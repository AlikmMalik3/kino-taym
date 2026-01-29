"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Play, Share2, Heart } from "lucide-react"
import VideoPlayer from "../../../components/VideoPlayer"

// Mock data for demonstration
const contentData: Record<string, any> = {
  anime: {
    "1": {
      id: "1",
      title: "Attack on Titan",
      year: 2013,
      rating: 9.0,
      genre: "Action, Dark Fantasy, Seinen",
      description:
        "Centuries ago, humanity faced extinction upon the discovery of the Titans—abnormally tall, gigantic humanoids that prey on humans for unknown reasons. A small percentage of humanity survived by walling themselves in a city protected by extremely high walls, even taller than the biggest Titans. Peace lasted for one hundred years until a colossal Titan appeared and destroyed the wall.",
      isPremium: false,
      cast: "Yuki Kaji, Marina Inoue, Josh Grelle",
      director: "Tetsuya Nakamura",
      episodes: 49,
      duration: "24 min per episode",
    },
  },
  drama: {
    "1": {
      id: "1",
      title: "Oylik Salom",
      year: 2020,
      rating: 8.2,
      genre: "Drama, Romance",
      description:
        "O'zbekiston telekanalida efirga chiqadigan drama serialida mohir aktyor va xonandalarning san'ati namoyish etiladi. Qo'ng'iroq, sevgi va ota-onalar o'rtasidagi munosabat bu serialning asosiy mavzusu.",
      isPremium: false,
      cast: "Uzbek actors",
      director: "Uzbek directors",
      episodes: 30,
      duration: "40 min per episode",
    },
  },
  kino: {
    "1": {
      id: "1",
      title: "The Shawshank Redemption",
      year: 1994,
      rating: 9.3,
      genre: "Drama",
      description:
        "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. The film portrays the friendship between a banker and a lifer imprisoned for the murder of his wife and her lover.",
      isPremium: true,
      cast: "Tim Robbins, Morgan Freeman, Bob Gunton",
      director: "Frank Darabont",
      duration: "142 min",
    },
  },
}

export default function DetailPage() {
  const params = useParams()
  const category = params.category as string
  const id = params.id as string
  
  const [isFavorite, setIsFavorite] = useState(false)
  const content = contentData[category]?.[id] || contentData.kino["1"]

  return (
    <div className="bg-black min-h-screen pb-12">
      {/* Video Player */}
      <VideoPlayer isPremium={content.isPremium} isLocked={content.isPremium} />

      {/* Content Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {content.title}
              </h1>
              {content.isPremium && (
                <span className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold text-sm">
                  PREMIUM
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 text-gray-400 mb-6">
              <span className="text-yellow-500 font-bold text-lg">
                {content.rating}★
              </span>
              <span>{content.year || "2024"}</span>
              <span>•</span>
              <span>{content.duration}</span>
              {content.episodes && <span>• {content.episodes} bo'lim</span>}
            </div>

            <p className="text-gray-300 leading-relaxed max-w-2xl">
              {content.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <button className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg transition-colors">
              <Play size={20} fill="currentColor" />
              Ko'rish
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-colors border ${
                isFavorite
                  ? "bg-yellow-500 text-black border-yellow-500"
                  : "bg-gray-900 text-white border-gray-700 hover:border-yellow-500"
              }`}
            >
              <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
              Sevimli
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-bold transition-colors border border-gray-700">
              <Share2 size={20} />
              Ulashish
            </button>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-gray-800">
          <div>
            <h3 className="text-gray-500 text-sm uppercase tracking-widest mb-2">
              Janr
            </h3>
            <p className="text-white font-semibold">{content.genre}</p>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm uppercase tracking-widest mb-2">
              Aktyorlar
            </h3>
            <p className="text-white font-semibold">{content.cast}</p>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm uppercase tracking-widest mb-2">
              Rejissor
            </h3>
            <p className="text-white font-semibold">{content.director}</p>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm uppercase tracking-widest mb-2">
              Yili
            </h3>
            <p className="text-white font-semibold">{content.year || "2024"}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
