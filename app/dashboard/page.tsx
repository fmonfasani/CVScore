"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DashboardSidebar } from "@/components/dashboard-sidebar"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const userStr = localStorage.getItem("user")
    if (!userStr) {
      router.push("/login")
    } else {
      setUser(JSON.parse(userStr))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) return null

  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar />

      {/* Overlay para móvil */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm shrink-0">
          <div className="flex items-center gap-4 md:hidden">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-blue-600 font-bold text-lg">CVScore</span>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center bg-gray-100 rounded-full p-1 border border-gray-200">
              <button className="px-3 py-1 rounded-full bg-white text-blue-600 text-xs font-bold shadow-sm">ES</button>
              <button className="px-3 py-1 rounded-full text-gray-600 text-xs font-medium hover:text-gray-900">
                EN
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-gray-600 hover:text-blue-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="text-right hidden sm:block">
                <p className="text-gray-900 text-sm font-semibold leading-none">{user.name}</p>
                <p className="text-gray-500 text-xs mt-1">Cuenta Gratuita</p>
              </div>
              <button
                onClick={handleLogout}
                className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm shadow-lg"
              >
                {user.name.charAt(0)}
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50">
          <div className="max-w-7xl mx-auto flex flex-col gap-6">
            {/* Welcome Section */}
            <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div>
                <h1 className="text-gray-900 text-2xl font-bold mb-1">Hola, {user.name.split(" ")[0]} 👋</h1>
                <p className="text-gray-600 text-base">Tienes 3 tareas pendientes para tu postulación en Uber.</p>
              </div>
              <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-4 bg-blue-50 border border-blue-100 p-4 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 text-white p-2 rounded-full shadow-sm">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Qué hacer ahora</p>
                    <p className="text-xs text-gray-600">Agregá 3 skills clave y subí tu match al 80%</p>
                  </div>
                </div>
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold whitespace-nowrap">
                  Optimizar CV
                </Button>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Main Column */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                {/* Metrics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-gray-600 text-xs font-bold uppercase tracking-wide">Match Actual</p>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="flex items-end gap-2">
                      <p className="text-4xl font-bold text-gray-900">68%</p>
                      <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100 mb-1">
                        +12%
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Rol objetivo: Sr. React Developer</p>
                  </div>

                  <div className="bg-white border border-orange-200 rounded-xl p-5 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-gray-600 text-xs font-bold uppercase tracking-wide">Skills Faltantes</p>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="flex items-end gap-2">
                      <p className="text-4xl font-bold text-orange-600">4</p>
                      <span className="text-orange-700 text-xs font-bold bg-orange-100 px-2 py-1 rounded-full border border-orange-200 mb-1">
                        Crítico
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Faltan: Docker, AWS, Typescript...</p>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-gray-600 text-xs font-bold uppercase tracking-wide">Estado ATS</p>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="flex items-end gap-2">
                      <p className="text-2xl font-bold text-gray-900 mt-2">Riesgo Bajo</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-4">
                      <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Legible al 85%</p>
                  </div>
                </div>

                {/* New Analysis Section */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Nuevo Análisis</h2>
                  <div className="flex flex-col md:flex-row gap-4 items-start">
                    <div className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg bg-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <div className="truncate">
                          <p className="text-sm font-semibold text-gray-900 truncate">CV_Alejandro_Dev_2023.pdf</p>
                          <p className="text-xs text-gray-600">Subido el 12 Oct</p>
                        </div>
                      </div>
                      <button className="text-blue-600 text-xs font-bold hover:underline">Cambiar</button>
                    </div>
                    <div className="w-full md:w-2/3 flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                            />
                          </svg>
                        </div>
                        <Input
                          className="pl-10"
                          placeholder="Pega URL de oferta (LinkedIn, Indeed, Torre...)"
                          type="text"
                        />
                      </div>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold whitespace-nowrap flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        Iniciar análisis
                      </Button>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">
                      Tip
                    </span>
                    <p className="text-xs text-gray-600">
                      Pega el link directo. El sistema detecta automáticamente si es LinkedIn, Indeed o Glassdoor.
                    </p>
                  </div>
                </div>

                {/* Recent Analysis Table */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-gray-900 text-lg font-bold">Últimos análisis</h3>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-600 tracking-wider">
                          <th className="p-4 font-semibold w-1/3">Rol & Empresa</th>
                          <th className="p-4 font-semibold hidden sm:table-cell">Detalles LATAM</th>
                          <th className="p-4 font-semibold text-center">Match Actual</th>
                          <th className="p-4 font-semibold text-right">Progreso</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        <tr className="bg-blue-50/30 hover:bg-blue-50 transition-colors border-l-4 border-l-blue-600">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded bg-white flex items-center justify-center overflow-hidden border border-gray-200 shrink-0">
                                <span className="text-xs font-bold">U</span>
                              </div>
                              <div>
                                <p className="font-bold text-gray-900">Senior React Developer</p>
                                <p className="text-xs text-gray-600">Uber • Hace 2h</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 hidden sm:table-cell">
                            <div className="flex flex-wrap gap-1">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700 border border-purple-200">
                                Pago en USD
                              </span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 border border-blue-200">
                                Remoto
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                              85%
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-1 text-emerald-600 font-bold text-xs">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                />
                              </svg>
                              +15%
                            </div>
                          </td>
                        </tr>
                        <tr className="hover:bg-gray-50 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200 shrink-0">
                                <span className="text-xs font-bold">A</span>
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">Frontend Engineer III</p>
                                <p className="text-xs text-gray-600">Airbnb • Ayer</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 hidden sm:table-cell">
                            <div className="flex flex-wrap gap-1">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-800 border border-orange-200">
                                Horario EST
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">
                              62%
                            </div>
                          </td>
                          <td className="p-4 text-right">
                            <span className="text-gray-400 text-xs">-</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Sidebar Column */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                {/* LinkedIn Optimization */}
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                      <h3 className="text-base font-bold text-gray-900">Optimización de LinkedIn</h3>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-4">
                    Aumenta tu visibilidad ante reclutadores optimizando tu perfil profesional.
                  </p>

                  <div className="bg-blue-50/50 rounded-lg p-3 border border-blue-100 mb-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">Fuerza del perfil</span>
                      <span className="text-sm font-bold text-blue-600">45%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
                      <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                      <p className="text-xs font-medium text-gray-600">
                        Estado: <span className="text-orange-600 font-bold">Bajo impacto</span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-5">
                    <div className="flex items-start gap-2.5">
                      <div className="bg-red-50 p-0.5 rounded border border-red-100 shrink-0">
                        <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <p className="text-xs text-gray-900 font-medium leading-tight pt-0.5">
                        Headline sin palabras clave de la oferta
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="bg-red-50 p-0.5 rounded border border-red-100 shrink-0">
                        <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <p className="text-xs text-gray-900 font-medium leading-tight pt-0.5">
                        Sección 'Acerca de' incompleta
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="bg-orange-50 p-0.5 rounded border border-orange-100 shrink-0">
                        <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                          />
                        </svg>
                      </div>
                      <p className="text-xs text-gray-900 font-medium leading-tight pt-0.5">
                        Faltan skills técnicas (3)
                      </p>
                    </div>
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center justify-center gap-2">
                    <span>Optimizar perfil de LinkedIn</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </div>

                {/* Smart Checklist */}
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Checklist Inteligente</h3>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Fuerza del Perfil
                      </span>
                      <span className="text-sm font-bold text-blue-600">75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "75%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-0 relative">
                    <div className="flex gap-3 pb-6 relative">
                      <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gray-200"></div>
                      <div className="relative z-10 w-6 h-6 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                        <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 line-through">Subir CV Original</p>
                      </div>
                    </div>

                    <div className="flex gap-3 pb-6 relative">
                      <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gray-200"></div>
                      <div className="relative z-10 w-6 h-6 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                        <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 line-through">Analizar Oferta (Uber)</p>
                      </div>
                    </div>

                    <div className="flex gap-3 pb-6 relative">
                      <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gray-200"></div>
                      <div className="relative z-10 w-6 h-6 rounded-full bg-white border-2 border-orange-500 flex items-center justify-center shrink-0 animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      </div>
                      <div className="w-full">
                        <div className="flex justify-between items-start w-full">
                          <p className="text-sm font-bold text-gray-900">Corregir Skills</p>
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                            +12%
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">Faltan palabras clave críticas.</p>
                        <button className="mt-2 text-xs font-semibold text-blue-600 hover:underline">
                          Ver sugerencias
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-3 pb-6 relative">
                      <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gray-200"></div>
                      <div className="relative z-10 w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center shrink-0">
                        <span className="text-xs text-gray-300">!</span>
                      </div>
                      <div className="w-full opacity-60">
                        <div className="flex justify-between items-start w-full">
                          <p className="text-sm font-medium text-gray-900">Optimizar Resumen</p>
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                            +8%
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 relative">
                      <div className="relative z-10 w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                          />
                        </svg>
                      </div>
                      <div className="w-full opacity-60">
                        <p className="text-sm font-medium text-gray-900">Exportar CV Optimizado</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-gray-100">
                    <div className="bg-gray-50 p-3 rounded border border-gray-200">
                      <div className="flex gap-2 items-start">
                        <svg className="w-4 h-4 text-amber-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                        </svg>
                        <p className="text-xs text-gray-600">
                          <span className="font-bold text-gray-900">Tip LATAM:</span> Los recruiters de esta oferta
                          priorizan experiencia en startups sobre corporaciones.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ATS Info */}
            <div className="mt-4 p-4 rounded-lg bg-blue-50/50 border border-blue-100 flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <div>
                <h4 className="text-sm font-bold text-gray-900">¿Cómo funciona el ATS?</h4>
                <p className="text-xs text-gray-600 mt-1 max-w-2xl">
                  Los sistemas ATS (Applicant Tracking Systems) filtran hasta el 75% de los CVs antes de que un humano
                  los lea. Usamos IA para simular estos filtros y asegurar que tu CV llegue a manos del reclutador.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
