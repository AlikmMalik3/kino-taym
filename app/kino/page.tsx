import CategoryLayout from "../../components/CategoryLayout"

const kinoContents = [
  { id: "1", title: "The Shawshank Redemption", poster: "", isPremium: true, rating: 9.3 },
  { id: "2", title: "The Dark Knight", poster: "", isPremium: true, rating: 9.0 },
  { id: "3", title: "Inception", poster: "", isPremium: true, rating: 8.8 },
  { id: "4", title: "Forrest Gump", poster: "", isPremium: false, rating: 8.8 },
  { id: "5", title: "Pulp Fiction", poster: "", isPremium: true, rating: 8.9 },
  { id: "6", title: "The Matrix", poster: "", isPremium: false, rating: 8.7 },
  { id: "7", title: "Gladiator", poster: "", isPremium: false, rating: 8.5 },
  { id: "8", title: "Interstellar", poster: "", isPremium: true, rating: 8.6 },
  { id: "9", title: "The Godfather", poster: "", isPremium: true, rating: 9.2 },
  { id: "10", title: "Parasite", poster: "", isPremium: false, rating: 8.6 },
]

export default function KinoPage() {
  return <CategoryLayout title="Kino" contents={kinoContents} category="kino" />
}
