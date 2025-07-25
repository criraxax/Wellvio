"use client"

import { Home, Calendar, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface BottomNavigationProps {
  currentPage: "inicio" | "historico" | "perfil"
}

export function BottomNavigation({ currentPage }: BottomNavigationProps) {
  const pathname = usePathname()

  const navItems = [
    {
      id: "inicio",
      label: "Início",
      icon: Home,
      href: "/dashboard",
    },
    {
      id: "historico",
      label: "Histórico",
      icon: Calendar,
      href: "/dashboard/historico",
    },
    {
      id: "perfil",
      label: "Perfil",
      icon: User,
      href: "/dashboard/perfil",
    },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-white/10 backdrop-blur-lg border-t border-white/20 px-6 py-4">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const IconComponent = item.icon
            const isActive = currentPage === item.id

            return (
              <Link key={item.id} href={item.href}>
                <div
                  className={`flex flex-col items-center space-y-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
                    isActive ? "bg-white/20 text-white" : "text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <IconComponent className={`w-6 h-6 ${isActive ? "scale-110" : ""}`} />
                  <span className="text-xs font-medium">{item.label}</span>
                  {isActive && <div className="w-1 h-1 bg-white rounded-full" />}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
