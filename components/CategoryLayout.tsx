import ContentCard from "./ContentCard"

interface Content {
  id: string
  title: string
  poster: string
  isPremium?: boolean
  rating?: number
}

interface CategoryLayoutProps {
  title: string
  contents: Content[]
  category: string
}

export default function CategoryLayout({
  title,
  contents,
  category,
}: CategoryLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {title}
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-transparent rounded-full" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {contents.map((content) => (
          <ContentCard
            key={content.id}
            {...content}
            category={category}
          />
        ))}
      </div>
    </div>
  )
}
