import Link from "next/link"
import { Crown } from "lucide-react"

export default function PremiumPromo() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="bg-gradient-to-r from-yellow-500/10 via-yellow-400/5 to-yellow-500/10 border border-yellow-500/30 rounded-lg p-8 md:p-12">
        <div className="flex items-center gap-4 mb-4">
          <Crown className="text-yellow-500" size={32} />
          <h2 className="text-3xl font-bold text-white">Premium Obuna</h2>
        </div>
        <p className="text-gray-300 mb-6 max-w-2xl">
          Barcha premium kino va seriallarni cheksiz tomosha qiling. Anime yoki
          drama obunasi olganlar uchun premium kinolar BEPUL!
        </p>
        <Link
          href="/premium"
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-lg transition-colors"
        >
          Obuna Sotib Olish
        </Link>
      </div>
    </div>
  )
}
