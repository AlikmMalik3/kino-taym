import CategoryLayout from "../../components/CategoryLayout"

const doramaContents = [
  { id: "1", title: "Boys Over Flowers", poster: "", isPremium: false, rating: 8.3 },
  { id: "2", title: "Itazura Kiss", poster: "", isPremium: false, rating: 8.1 },
  { id: "3", title: "Hana Yori Dango", poster: "", isPremium: true, rating: 8.4 },
  { id: "4", title: "Coffee Prince", poster: "", isPremium: false, rating: 8.2 },
  { id: "5", title: "Winter Sonata", poster: "", isPremium: true, rating: 8.0 },
  { id: "6", title: "Descendants of the Sun", poster: "", isPremium: false, rating: 8.5 },
  { id: "7", title: "My Love from the Star", poster: "", isPremium: false, rating: 8.6 },
  { id: "8", title: "Heirs", poster: "", isPremium: true, rating: 8.2 },
  { id: "9", title: "Boys Over Flowers: The Final", poster: "", isPremium: false, rating: 7.9 },
  { id: "10", title: "Playful Kiss", poster: "", isPremium: false, rating: 8.0 },
]

export default function DoramaPage() {
  return <CategoryLayout title="Dorama" contents={doramaContents} category="dorama" />
}
