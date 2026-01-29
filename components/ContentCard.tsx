import Link from "next/link"
import { Play, Star } from "lucide-react"

interface ContentCardProps {
  id: string
  title: string
  poster: string
  isPremium?: boolean
  rating?: number
  category: string
}

export default function ContentCard({
  id,
  title,
  poster,
  isPremium = false,
  rating = 8.5,
  category,
}: ContentCardProps) {
  return (
    <Link href={`/${category}/${id}`}>
      <div className="group relative overflow-hidden rounded-lg cursor-pointer h-80">
        {/* Poster Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{
            backgroundImage: `linear-gradient(135deg, #4a5568 0%, #2d3748 100%)`,
          }}
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        {/* Premium Badge */}
        {isPremium && (
          <div className="absolute top-4 right-4 z-10 bg-yellow-500 text-black px-3 py-1 rounded-full font-bold text-sm">
            PREMIUM
          </div>
        )}

        {/* Content Overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex flex-col items-center justify-center p-4">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-3">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black p-3 rounded-full transition-colors">
              <Play size={24} fill="currentColor" />
            </button>
            <span className="text-white font-semibold text-center text-sm">
              Ko'rish
            </span>
          </div>
        </div>

        {/* Info Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
          <h3 className="text-white font-bold text-sm line-clamp-2 group-hover:text-yellow-500 transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <Star size={14} className="text-yellow-500" fill="currentColor" />
            <span className="text-gray-300 text-xs">{rating}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
