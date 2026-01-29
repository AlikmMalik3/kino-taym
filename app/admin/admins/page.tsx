"use client"

import { Plus, Trash2, Shield, Calendar } from "lucide-react"
import { useState } from "react"

interface Admin {
  id: number
  name: string
  email: string
  role: "SUPER_ADMIN" | "ADMIN" | "MODERATOR"
  joinDate: string
}

export default function AdminsPage() {
  const [showAddModal, setShowAddModal] = useState(false)

  const admins: Admin[] = [
    {
      id: 1,
      name: "Admin Raxbar",
      email: "admin@kinotaym.com",
      role: "SUPER_ADMIN",
      joinDate: "2023-01-01",
    },
    {
      id: 2,
      name: "Feruz Nuriddinov",
      email: "feruz@kinotaym.com",
      role: "ADMIN",
      joinDate: "2024-01-15",
    },
    {
      id: 3,
      name: "Lola Qo'ng'qieva",
      email: "lola@kinotaym.com",
      role: "MODERATOR",
      joinDate: "2024-02-20",
    },
  ]

  const getRoleColor = (role: string) => {
    switch (role) {
      case "SUPER_ADMIN":
        return "bg-red-500/20 text-red-500"
      case "ADMIN":
        return "bg-yellow-500/20 text-yellow-500"
      case "MODERATOR":
        return "bg-blue-500/20 text-blue-500"
      default:
        return "bg-gray-500/20 text-gray-500"
    }
  }

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Admin Boshqarish</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg transition-colors"
        >
          <Plus size={20} />
          Yangi Admin Qo'shish
        </button>
      </div>

      {/* Role Definitions */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={20} className="text-red-500" />
            <p className="font-semibold text-red-500">Super Admin</p>
          </div>
          <p className="text-gray-400 text-sm">
            To'liq nazorat - Butun sistemani boshqarish
          </p>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={20} className="text-yellow-500" />
            <p className="font-semibold text-yellow-500">Admin</p>
          </div>
          <p className="text-gray-400 text-sm">
            Kontentni boshqarish va foydalanuvchilar
          </p>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={20} className="text-blue-500" />
            <p className="font-semibold text-blue-500">Moderator</p>
          </div>
          <p className="text-gray-400 text-sm">
            Kontentni moderatsiya qilish
          </p>
        </div>
      </div>

      {/* Admins Table */}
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
                Rol
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Qo'shildi
              </th>
              <th className="px-6 py-4 text-left text-gray-400 font-semibold">
                Amallar
              </th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr
                key={admin.id}
                className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors"
              >
                <td className="px-6 py-4 text-white font-semibold">
                  {admin.name}
                </td>
                <td className="px-6 py-4 text-gray-400">{admin.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRoleColor(admin.role)}`}>
                    {admin.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-400 flex items-center gap-2">
                  <Calendar size={16} />
                  {new Date(admin.joinDate).toLocaleDateString("uz-UZ")}
                </td>
                <td className="px-6 py-4">
                  {admin.role !== "SUPER_ADMIN" && (
                    <button className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Admin Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Yangi Admin Qo'shish
            </h2>

            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Ismi"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
              />
              <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-500">
                <option>Admin Rolini Tanlang</option>
                <option>ADMIN</option>
                <option>MODERATOR</option>
              </select>
              <input
                type="password"
                placeholder="Parol"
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
