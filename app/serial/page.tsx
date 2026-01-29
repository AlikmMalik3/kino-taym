import CategoryLayout from "../../components/CategoryLayout"

const serialContents = [
  { id: "1", title: "Breaking Bad", poster: "", isPremium: true, rating: 9.5 },
  { id: "2", title: "Game of Thrones", poster: "", isPremium: true, rating: 9.2 },
  { id: "3", title: "The Office", poster: "", isPremium: false, rating: 9.0 },
  { id: "4", title: "Stranger Things", poster: "", isPremium: true, rating: 8.7 },
  { id: "5", title: "The Crown", poster: "", isPremium: true, rating: 8.6 },
  { id: "6", title: "Sherlock", poster: "", isPremium: false, rating: 9.1 },
  { id: "7", title: "The Mandalorian", poster: "", isPremium: true, rating: 8.7 },
  { id: "8", title: "Friends", poster: "", isPremium: false, rating: 8.9 },
  { id: "9", title: "The Witcher", poster: "", isPremium: true, rating: 8.2 },
  { id: "10", title: "Chernobyl", poster: "", isPremium: false, rating: 9.3 },
]

export default function SerialPage() {
  return <CategoryLayout title="Serial" contents={serialContents} category="serial" />
}
