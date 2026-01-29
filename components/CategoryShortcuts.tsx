import Link from "next/link"

const categories = [
  { name: "Anime", href: "/anime", icon: "🎌" },
  { name: "Drama", href: "/drama", icon: "🎭" },
  { name: "Dorama", href: "/dorama", icon: "🌸" },
  { name: "Kino", href: "/kino", icon: "🎬" },
  { name: "Serial", href: "/serial", icon: "📺" },
]

export default function CategoryShortcuts() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-white mb-8">Kategoriyalar</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.href}
            href={cat.href}
            className="group relative overflow-hidden rounded-lg"
          >
            <div className="bg-gradient-to-br from-gray-900 to-black p-8 text-center border border-gray-800 hover:border-yellow-500 transition-colors h-40 flex flex-col items-center justify-center">
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="text-white font-bold group-hover:text-yellow-500 transition-colors">
                {cat.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
