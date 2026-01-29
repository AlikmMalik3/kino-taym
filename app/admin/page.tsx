"use client"

import {
  BarChart3,
  FileText,
  Users,
  TrendingUp,
  Calendar,
  Eye,
} from "lucide-react"

export default function AdminDashboard() {
  const stats = [
    {
      label: "Jami Kontenti",
      value: "1,247",
      icon: FileText,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Foydalanuvchilar",
      value: "15,893",
      icon: Users,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      label: "Kunlik Ko'rishlar",
      value: "28,495",
      icon: Eye,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      label: "Premium Obunalar",
      value: "3,284",
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ]

  const recentContent = [
    {
      id: 1,
      title: "Attack on Titan Season 4",
      type: "Anime",
      status: "Active",
      isPremium: false,
    },
    {
      id: 2,
      title: "The Shawshank Redemption",
      type: "Kino",
      status: "Active",
      isPremium: true,
    },
    {
      id: 3,
      title: "Boys Over Flowers",
      type: "Dorama",
      status: "Active",
      isPremium: false,
    },
    {
      id: 4,
      title: "Breaking Bad",
      type: "Serial",
      status: "Active",
      isPremium: true,
    },
  ]

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400 flex items-center gap-2">
          <Calendar size={16} />
          Bugun, {new Date().toLocaleDateString("uz-UZ")}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => {
          const Icon = stat.icon

          return (
            <div
              key={idx}
              className={`${stat.bgColor} border border-gray-800 rounded-lg p-6`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="space-y-1">
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
                <Icon className={`${stat.color}`} size={28} />
              </div>
              <div className="text-xs text-gray-500">
                Keyin bir oyga + 12%
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Content */}
        <div className="lg:col-span-2 bg-gray-900/50 border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-6">
            So'nggi Qo'shilgan Kontenti
          </h2>
          <div className="space-y-4">
            {recentContent.map((content) => (
              <div
                key={content.id}
                className="flex items-center justify-between p-4 bg-gray-800/50 border border-gray-700 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="text-white font-semibold">{content.title}</h3>
                  <p className="text-gray-400 text-sm">{content.type}</p>
                </div>
                <div className="flex items-center gap-4">
                  {content.isPremium && (
                    <span className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full text-sm font-semibold">
                      Premium
                    </span>
                  )}
                  <span className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-sm font-semibold">
                    {content.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-6">So'nggi Faoliyat</h2>
          <div className="space-y-4">
            {[
              "Yangi foydalanuvchi ro'yxatga olindi",
              "Kontenti yangilandi",
              "Admin qo'shildi",
              "Premium obunacha bekor qildi",
            ].map((activity, idx) => (
              <div
                key={idx}
                className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg"
              >
                <p className="text-gray-300 text-sm">{activity}</p>
                <p className="text-gray-500 text-xs mt-1">
                  {Math.floor(Math.random() * 60)} min oldin
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
