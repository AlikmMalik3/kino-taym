"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  FileText,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"

const menuItems = [
  { label: "Dashboard", href: "/admin", icon: BarChart3 },
  { label: "Kontenti Boshqarish", href: "/admin/content", icon: FileText },
  { label: "Foydalanuvchilar", href: "/admin/users", icon: Users },
  { label: "Admin Boshqarish", href: "/admin/admins", icon: Settings },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-900 rounded-lg text-yellow-500"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform duration-300 w-64 bg-gray-950 border-r border-gray-800 p-6 fixed lg:relative h-screen z-40`}
      >
        {/* Logo */}
        <Link href="/admin" className="flex items-center gap-2 mb-12">
          <span className="text-yellow-500 text-2xl">▶</span>
          <span className="font-bold text-white">ADMIN</span>
        </Link>

        {/* Menu Items */}
        <nav className="space-y-2 mb-12">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-yellow-500 text-black"
                    : "text-gray-400 hover:text-white hover:bg-gray-900"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Logout Button */}
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-900/20 text-red-400 hover:bg-red-900/40 transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Chiqish</span>
        </button>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
