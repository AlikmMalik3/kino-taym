"use client"

import { Search, Trash2, Mail, Calendar } from "lucide-react"
import { useState } from "react"

interface User {
  id: number
  name: string
  email: string
  joinDate: string
  subscription: "FREE" | "PREMIUM"
  status: "Active" | "Inactive"
}

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const users: User[] = [
    {
      id: 1,
      name: "Ali Mahmudov",
      email: "ali@example.com",
      joinDate: "2024-01-15",
      subscription: "PREMIUM",
      status: "Active",
    },
    {
      id: 2,
      name: "Gulnoza Karimova",
      email: "gulnoza@example.com",
      joinDate: "2024-02-20",
      subscription: "FREE",
      status: "Active",
    },
    {
      id: 3,
      name: "Feruz Xalilov",
      email: "feruz@example.com",
      joinDate: "2024-01-10",
      subscription: "PREMIUM",
      status: "Active",
    },
    {
      id: 4,
      name: "Lola Rahimova",
      email: "lola@example.com",
      joinDate: "2024-03-05",
      subscription: "FREE",
      status: "Inactive",
    },
    {
      id: 5,
      name: "Rustam Isayev",
      email: "rustam@example.com",
      joinDate: "2024-02-28",
      subscription: "PREMIUM",
      status: "Active",
    },
  ]

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Foydalanuvchilar</h1>
        <p className="text-gray-400">Jami: {users.length} ta foydalanuvchi</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">Jami Foydalanuvchilar</p>
          <p className="text-2xl font-bold text-blue-500">
            {users.length}
          </p>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">Premium Obunachlar</p>
          <p className="text-2xl font-bold text-yellow-500">
            {users.filter((u) => u.subscription === "PREMIUM").length}
          </p>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">Faol</p>
          <p className="text-2xl font-bold text-green-500">
            {users.filter((u) => u.status === "Active").length}
          </p>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <p className="text-gray-400 text-sm mb-1">Nofaol</p>
          <p className="text-2xl font-bold text-red-500">
            {users.filter((u) => u.status === "Inactive").length}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-8 relative">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          placeholder="Foydalanuvchini qidirish..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
        />
      </div>

      {/* Users Table */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Ismi
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Email
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Ro'yxatga Olindi
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Obuna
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
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
              >
                <td className="px-6 py-4 text-white font-semibold">
                  {user.name}
                </td>
                <td className="px-6 py-4 text-gray-400 flex items-center gap-2">
                  <Mail size={16} />
                  {user.email}
                </td>
                <td className="px-6 py-4 text-gray-400 flex items-center gap-2">
                  <Calendar size={16} />
                  {new Date(user.joinDate).toLocaleDateString("uz-UZ")}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.subscription === "FREE"
                        ? "bg-gray-500/20 text-gray-400"
                        : "bg-yellow-500/20 text-yellow-500"
                    }`}
                  >
                    {user.subscription}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.status === "Active"
                        ? "bg-green-500/20 text-green-500"
                        : "bg-red-500/20 text-red-500"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
