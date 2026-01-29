import HeroBanner from "../components/HeroBanner"
import CategoryShortcuts from "../components/CategoryShortcuts"
import PremiumPromo from "../components/PremiumPromo"

export default function Home() {
  return (
    <div className="space-y-12">
      <HeroBanner />
      <CategoryShortcuts />
      <PremiumPromo />
    </div>
  )
}
