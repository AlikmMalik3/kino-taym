import CategoryLayout from "../../components/CategoryLayout"

const dramaContents = [
  { id: "1", title: "Oylik Salom", poster: "", isPremium: false, rating: 8.2 },
  { id: "2", title: "Sevgi va To'qnash", poster: "", isPremium: false, rating: 7.9 },
  { id: "3", title: "Yulduzlar Yo'li", poster: "", isPremium: true, rating: 8.5 },
  { id: "4", title: "Qalbim To'rt Hona", poster: "", isPremium: false, rating: 7.8 },
  { id: "5", title: "Ashklar Sayyori", poster: "", isPremium: true, rating: 8.3 },
  { id: "6", title: "Yurakdagi Rang", poster: "", isPremium: false, rating: 8.1 },
  { id: "7", title: "Axirgi Umid", poster: "", isPremium: false, rating: 7.7 },
  { id: "8", title: "Noor va Soya", poster: "", isPremium: true, rating: 8.4 },
  { id: "9", title: "Qo'ng'iroq", poster: "", isPremium: false, rating: 8.0 },
  { id: "10", title: "Mehr Sayyori", poster: "", isPremium: false, rating: 8.2 },
]

export default function DramaPage() {
  return <CategoryLayout title="Drama" contents={dramaContents} category="drama" />
}
