"use client"

import { Plus, Edit2, Trash2, Search } from "lucide-react"
import { useState } from "react"

interface Content {
  id: number
  title: string
  category: string
  type: "FREE" | "PREMIUM"
  status: "Active" | "Inactive"
}

export default function ContentManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const contents: Content[] = [
    {
      id: 1,
      title: "Attack on Titan",
      category: "Anime",
      type: "FREE",
      status: "Active",
    },
    {
      id: 2,
      title: "The Shawshank Redemption",
      category: "Kino",
      type: "PREMIUM",
      status: "Active",
    },
    {
      id: 3,
      title: "Boys Over Flowers",
      category: "Dorama",
      type: "FREE",
      status: "Active",
    },
    {
      id: 4,
      title: "Breaking Bad",
      category: "Serial",
      type: "PREMIUM",
      status: "Active",
    },
    {
      id: 5,
      title: "Demon Slayer",
      category: "Anime",
      type: "PREMIUM",
      status: "Active",
    },
  ]

  const categories = ["Anime", "Drama", "Dorama", "Kino", "Serial"]

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Kontenti Boshqarish</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg transition-colors"
        >
          <Plus size={20} />
          Yangi Kontenti Qo'shish
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Kontentni qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
          />
        </div>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500"
        >
          <option value="all">Barcha kategoriyalar</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Content Table */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Sarlavha
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Kategoriya
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Turi
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Holati
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Amallar
              </th>
            </tr>
          </thead>
          <tbody>
            {contents.map((content) => (
              <tr
                key={content.id}
                className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
              >
                <td className="px-6 py-4 text-white font-semibold">
                  {content.title}
                </td>
                <td className="px-6 py-4 text-gray-400">{content.category}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      content.type === "FREE"
                        ? "bg-green-500/20 text-green-500"
                        : "bg-yellow-500/20 text-yellow-500"
                    }`}
                  >
                    {content.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-500/20 text-blue-500">
                    {content.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <button className="p-2 hover:bg-yellow-500/20 text-yellow-500 rounded-lg transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-2xl w-full p-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Yangi Kontentni Qo'shish
            </h2>

            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Sarlavha"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
              />
              <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500">
                <option>Kategoriyasini tanlang</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500">
                <option>FREE</option>
                <option>PREMIUM</option>
              </select>
              <textarea
                placeholder="Tavsifi"
                rows={4}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold px-6 py-3 rounded-lg transition-colors"
              >
                Bekor Qilish
              </button>
              <button className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg transition-colors">
                Qo'shish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
