"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home, FileText, Edit3, FolderKanban, Settings, Linkedin } from "lucide-react"

export function DashboardSidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <aside className="w-64 flex flex-col bg-white border-r border-gray-200">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <span className="text-xl font-bold">
            CV<span className="text-blue-600">Score</span>
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 flex flex-col gap-1 mt-6">
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isActive("/dashboard")
              ? "bg-blue-50 text-blue-600 border border-blue-100 font-semibold"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-sm font-medium">Dashboard</span>
        </Link>

        <Link
          href="/dashboard/analisis"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isActive("/dashboard/analisis")
              ? "bg-blue-50 text-blue-600 border border-blue-100 font-semibold"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <FileText className="w-5 h-5" />
          <span className="text-sm font-medium">Análisis de CV</span>
        </Link>

        <Link
          href="/dashboard/carta-presentacion"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isActive("/dashboard/carta-presentacion")
              ? "bg-blue-50 text-blue-600 border border-blue-100 font-semibold"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <Edit3 className="w-5 h-5" />
          <span className="text-sm font-medium">Carta de presentación</span>
        </Link>

        <Link
          href="/dashboard/seguimiento"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isActive("/dashboard/seguimiento")
              ? "bg-blue-50 text-blue-600 border border-blue-100 font-semibold"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <FolderKanban className="w-5 h-5" />
          <span className="text-sm font-medium">Seguimiento</span>
        </Link>

        <Link
          href="/dashboard/optimizacion-linkedin"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isActive("/dashboard/optimizacion-linkedin")
              ? "bg-blue-50 text-blue-600 border border-blue-100 font-semibold"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <Linkedin className="w-5 h-5" />
          <span className="text-sm font-medium">Optimización LinkedIn</span>
        </Link>

        <Link
          href="/dashboard/configuracion"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mb-2 ${
            isActive("/dashboard/configuracion")
              ? "bg-blue-50 text-blue-600 border border-blue-100 font-semibold"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm font-medium">Configuración</span>
        </Link>

        <div className="p-4 rounded-xl bg-gradient-to-br from-slate-800 to-black text-white relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-blue-600 rounded-full blur-2xl opacity-50"></div>
          <p className="text-xs font-bold uppercase tracking-wider mb-1 text-blue-100 relative z-10">Plan Free</p>
          <p className="text-gray-300 text-xs mb-3 relative z-10">
            Estás usando funciones básicas. Desbloqueá +15% de match con Pro.
          </p>
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold relative z-10">
            Mejorar a Pro
          </Button>
        </div>
      </nav>
    </aside>
  )
}
