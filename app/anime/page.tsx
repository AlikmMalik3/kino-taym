import CategoryLayout from "../../components/CategoryLayout"

const animeContents = [
  { id: "1", title: "Attack on Titan", poster: "", isPremium: false, rating: 9.0 },
  { id: "2", title: "Death Note", poster: "", isPremium: false, rating: 8.8 },
  { id: "3", title: "Demon Slayer", poster: "", isPremium: true, rating: 8.9 },
  { id: "4", title: "My Hero Academia", poster: "", isPremium: false, rating: 8.4 },
  { id: "5", title: "Jujutsu Kaisen", poster: "", isPremium: true, rating: 8.7 },
  { id: "6", title: "Naruto", poster: "", isPremium: false, rating: 8.3 },
  { id: "7", title: "One Piece", poster: "", isPremium: false, rating: 8.9 },
  { id: "8", title: "Steins;Gate", poster: "", isPremium: false, rating: 9.1 },
  { id: "9", title: "Neon Genesis Evangelion", poster: "", isPremium: true, rating: 7.9 },
  { id: "10", title: "Cowboy Bebop", poster: "", isPremium: false, rating: 8.8 },
]

export default function AnimePage() {
  return <CategoryLayout title="Anime" contents={animeContents} category="anime" />
}
