"use client"

import { Check, Crown, Gift } from "lucide-react"
import { useState } from "react"

interface Plan {
  id: string
  name: string
  duration: number
  period: string
  price: number
  currency: string
  benefits: string[]
  popular: boolean
}

const plans: Plan[] = [
  {
    id: "7days",
    name: "7 Kun",
    duration: 7,
    period: "kun",
    price: 25000,
    currency: "so'm",
    benefits: [
      "Barcha premium kinolar",
      "Reklama yo'q",
      "HD sifati",
      "Har qanday qurilmada",
    ],
    popular: false,
  },
  {
    id: "30days",
    name: "1 Oy",
    duration: 30,
    period: "oy",
    price: 79000,
    currency: "so'm",
    benefits: [
      "Barcha premium kontenti",
      "Reklama yo'q",
      "Full HD sifati",
      "4 ta qurilmada",
      "Offline ko'rish",
      "Erta kirish",
    ],
    popular: true,
  },
  {
    id: "90days",
    name: "3 Oy",
    duration: 90,
    period: "oy",
    price: 199000,
    currency: "so'm",
    benefits: [
      "Barcha premium kontenti",
      "Reklama yo'q",
      "4K sifati",
      "6 ta qurilmada",
      "Offline ko'rish",
      "Erta kirish",
      "Eksklyuziv aksess",
    ],
    popular: false,
  },
]

export default function PremiumPage() {
  const [selectedPlan, setSelectedPlan] = useState("30days")

  return (
    <div className="bg-black min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Crown className="text-yellow-500" size={40} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Premium Obuna
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Eng so'nggi va eng mashhur filmlarni cheksiz tomosha qiling
          </p>
        </div>

        {/* Bonus Info */}
        <div className="mb-12 bg-gradient-to-r from-yellow-500/10 via-yellow-400/5 to-yellow-500/10 border border-yellow-500/30 rounded-lg p-8">
          <div className="flex items-start gap-4">
            <Gift className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="text-white font-bold text-lg mb-2">Bonus Dars</h3>
              <p className="text-gray-300">
                Anime yoki drama obunasi → premium kinolar BEPUL! Anime yoki
                drama obunasiga ega bo'lsangiz, premium kinolarni boshqa
                to'lovning o'z siz istisno qilib ko'ring.
              </p>
            </div>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative rounded-lg overflow-hidden transition-all duration-300 cursor-pointer ${
                plan.popular
                  ? "ring-2 ring-yellow-500 md:scale-105"
                  : "border border-gray-800"
              } ${
                selectedPlan === plan.id
                  ? "bg-gradient-to-br from-gray-900 to-black"
                  : "bg-gray-900/50 hover:bg-gray-900"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-4 right-4 bg-yellow-500 text-black px-4 py-1 rounded-full font-bold text-sm">
                  MASHHUR
                </div>
              )}

              <div className="p-8">
                {/* Plan Name & Duration */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-400 mb-6">
                  {plan.duration} {plan.period}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-4xl font-bold text-yellow-500">
                    {plan.price.toLocaleString()}
                  </span>
                  <span className="text-gray-400 ml-2">{plan.currency}</span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-bold transition-colors mb-8 ${
                    selectedPlan === plan.id
                      ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                      : "bg-gray-800 hover:bg-gray-700 text-white"
                  }`}
                >
                  Sotib Olish
                </button>

                {/* Benefits */}
                <div className="space-y-4">
                  {plan.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check
                        className="text-yellow-500 flex-shrink-0 mt-0.5"
                        size={18}
                      />
                      <span className="text-gray-300 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-900/50 rounded-lg p-8 border border-gray-800">
          <h2 className="text-2xl font-bold text-white mb-8">
            Tez-tez Beriladigan Savollar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-2">
                Obunani bekor qilishim mumkinmi?
              </h3>
              <p className="text-gray-400">
                Ha, obunani istalgan vaqtda bekor qilishingiz mumkin. Hech
                qanday qo'shimcha to'lovlar yoki jarimalar yo'q.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">
                Necha ta qurilmada foydalanishim mumkin?
              </h3>
              <p className="text-gray-400">
                Obuna tiplari bo'yicha farqli qilinadi. 7 kun = 1 qurilma, 30
                kun = 4 qurilma, 90 kun = 6 qurilma.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">
                Offline ko'rish qo'llab-quvvatlanadi?
              </h3>
              <p className="text-gray-400">
                Ha, 30 va 90 kunlik obunalar offline ko'rishni qo'llab-quvatlar.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">
                Qaysi to'lov usullarini qabul qilasiz?
              </h3>
              <p className="text-gray-400">
                Biz Payme, Click, Apelsin va bank kartalarini qabul qilamiz.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 border-t border-gray-800 pt-16">
          <h2 className="text-2xl font-bold text-white mb-8">
            Foydalanuvchi Sharhilari
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-gray-900/50 border border-gray-800 rounded-lg p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  {idx === 1
                    ? "Juda zo'r platforma! Kontenti juda to'la va sifati o'ta yaxshi."
                    : idx === 2
                    ? "Obunani sotib olganimdan keyin hech bir reklama yo'q. Juda yaxshi!"
                    : "Hammasini bir joyda topish mumkin. Tavsiya qilamaymiz, balki majbur aytamaymiz!"}
                </p>
                <p className="text-gray-500">
                  {idx === 1
                    ? "Ali M."
                    : idx === 2
                    ? "Gulnoza K."
                    : "Feruz X."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
