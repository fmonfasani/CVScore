"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DashboardSidebar } from "@/components/dashboard-sidebar"

export default function CartaPresentacionPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedCV, setSelectedCV] = useState("1")
  const [jobDescription, setJobDescription] = useState("")
  const [tone, setTone] = useState("professional")
  const [generated, setGenerated] = useState(false)

  const handleGenerate = () => {
    setGenerated(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Overlay para móvil */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <Link href="#" className="hover:text-blue-600">
                    Herramientas
                  </Link>
                  <span>/</span>
                  <span className="text-gray-900 font-medium">Generador de Cartas</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">Carta de Presentación</h1>
                <p className="text-sm text-gray-600">
                  Genera una carta personalizada y optimizada para ATS en segundos.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium px-2 py-1 rounded bg-green-100 text-green-700 border border-green-200">
                IA Activa
              </span>
              <span className="text-xs font-medium px-2 py-1 rounded bg-blue-100 text-blue-700 border border-blue-200">
                Versión Beta
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Panel: Configuration */}
              <div className="lg:col-span-5 xl:col-span-4">
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                    Configuración
                  </h3>

                  <div className="space-y-5">
                    {/* CV Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="selectedCV" className="text-sm font-medium text-gray-900">
                        CV Base
                      </Label>
                      <Select value={selectedCV} onValueChange={setSelectedCV} className="w-full">
                        <SelectTrigger className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                          <SelectValue placeholder="Selecciona un CV" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">CV Fullstack Developer (Principal)</SelectItem>
                          <SelectItem value="2">CV Project Manager</SelectItem>
                          <SelectItem value="3">CV Versión Inglés</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Job Description */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label htmlFor="jobDescription" className="text-sm font-medium text-gray-900">
                          Oferta de Trabajo
                        </Label>
                        <button className="text-xs text-blue-600 font-medium hover:underline">
                          Importar desde URL
                        </button>
                      </div>
                      <Textarea
                        id="jobDescription"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder="Pega aquí la descripción del puesto (responsabilidades, requisitos, skills)..."
                        className="h-32 resize-none text-sm"
                      />
                    </div>

                    {/* Tone Selector */}
                    <div className="space-y-2">
                      <Label htmlFor="tone" className="text-sm font-medium text-gray-900">
                        Tono de comunicación
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { value: "professional", label: "Profesional" },
                          { value: "friendly", label: "Cercano" },
                          { value: "persuasive", label: "Persuasivo" },
                          { value: "direct", label: "Directo" },
                        ].map((option) => (
                          <label key={option.value} className="cursor-pointer">
                            <input
                              type="radio"
                              name="tone"
                              value={option.value}
                              checked={tone === option.value}
                              onChange={(e) => setTone(e.target.value)}
                              className="sr-only peer"
                            />
                            <div className="px-3 py-1.5 rounded-full border border-gray-300 bg-white text-xs font-medium text-gray-600 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 transition-all">
                              {option.label}
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Generate Button */}
                    <div className="pt-2">
                      <Button
                        onClick={handleGenerate}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg transition-all"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                        Generar carta con IA
                      </Button>
                      <p className="text-center text-xs text-gray-500 mt-2">Consume 1 crédito de tu plan</p>
                    </div>
                  </div>
                </div>

                {/* Tips Card */}
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3 items-start">
                  <svg
                    className="w-5 h-5 text-blue-600 shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-blue-900">Tip Pro</h4>
                    <p className="text-xs text-blue-900 leading-relaxed">
                      Incluye el nombre de la empresa y del reclutador en la descripción para que la IA personalice el
                      saludo y aumente tu tasa de respuesta.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Panel: Preview */}
              <div className="lg:col-span-7 xl:col-span-8">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  {/* Preview Toolbar */}
                  {generated && (
                    <div className="flex flex-wrap items-center justify-between gap-3 p-3 border-b border-gray-200 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <span className="flex w-2.5 h-2.5 rounded-full bg-green-500"></span>
                        <span className="text-sm font-medium text-gray-900">Generación completada</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="text-xs bg-transparent">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                          Copiar
                        </Button>
                        <Button variant="outline" size="sm" className="text-xs bg-transparent">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                          PDF
                        </Button>
                        <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                          </svg>
                          Regenerar
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Document Content */}
                  <div className="p-8 bg-gray-50 min-h-[600px]">
                    {generated ? (
                      <div className="max-w-3xl mx-auto bg-white shadow-md p-12 text-sm leading-relaxed">
                        {/* Letter Header */}
                        <div className="mb-8 border-b border-gray-200 pb-6">
                          <h2 className="text-2xl font-bold text-gray-900 mb-1">Juan Pérez</h2>
                          <p className="text-gray-600 mb-4">Desarrollador Fullstack Senior</p>
                          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                              </svg>
                              juan.perez@email.com
                            </span>
                            <span className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                />
                              </svg>
                              +52 55 1234 5678
                            </span>
                            <span className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                                />
                              </svg>
                              linkedin.com/in/juanperez
                            </span>
                          </div>
                        </div>

                        {/* Letter Date & Recipient */}
                        <div className="mb-8">
                          <p className="mb-4 text-gray-600">24 de Octubre, 2023</p>
                          <p className="font-bold text-gray-900">Equipo de Selección</p>
                          <p className="text-gray-600">TechSolutions LatAm</p>
                        </div>

                        {/* Letter Body */}
                        <div className="space-y-4 text-gray-700">
                          <p>Estimado equipo de TechSolutions,</p>
                          <p>
                            Con gran entusiasmo les escribo para postularme al puesto de{" "}
                            <span className="bg-blue-100 text-blue-800 px-1 rounded font-medium">
                              Senior Frontend Developer
                            </span>
                            . Habiendo seguido de cerca el crecimiento de TechSolutions en el mercado de fintech
                            latinoamericano, me siento muy alineado con su misión de democratizar los servicios
                            financieros a través de tecnología escalable.
                          </p>
                          <p>
                            En mis más de 6 años de experiencia, me he especializado en construir interfaces robustas
                            utilizando{" "}
                            <span className="bg-blue-100 text-blue-800 px-1 rounded font-medium">
                              React y TypeScript
                            </span>
                            , tecnologías que veo son centrales en su stack actual. En mi rol anterior en FinTechGlobal,
                            lideré la migración de una arquitectura monolítica a micro-frontends, lo que resultó en una
                            mejora del{" "}
                            <span className="bg-green-100 text-green-800 px-1 rounded font-medium">
                              40% en el tiempo de carga
                            </span>{" "}
                            y una mayor eficiencia para el equipo de desarrollo.
                          </p>
                          <p>
                            Entiendo que buscan a alguien con capacidad para{" "}
                            <span className="bg-blue-100 text-blue-800 px-1 rounded font-medium">
                              liderar equipos ágiles
                            </span>
                            . Mi experiencia mentorizando a 4 desarrolladores junior y facilitando ceremonias Scrum me
                            ha permitido desarrollar un liderazgo técnico que equilibra la excelencia en el código con
                            el crecimiento humano del equipo.
                          </p>
                          <p>
                            Me entusiasma especialmente su enfoque en{" "}
                            <span className="bg-blue-100 text-blue-800 px-1 rounded font-medium">
                              accesibilidad y UX inclusiva
                            </span>
                            . Recientemente implementé un sistema de design tokens y componentes accesibles (WCAG 2.1
                            AA) que incrementó el engagement en usuarios con necesidades especiales en un 35%.
                          </p>
                          <p>
                            Estoy convencido de que mi experiencia técnica, combinada con mi pasión por crear productos
                            que realmente impacten en la vida de las personas, me posicionan como un candidato ideal
                            para este rol. Me encantaría tener la oportunidad de conversar sobre cómo puedo contribuir
                            al próximo capítulo de crecimiento de TechSolutions.
                          </p>
                          <p>Quedo atento a sus comentarios.</p>
                          <p className="mt-8">
                            Cordialmente,
                            <br />
                            <span className="font-bold text-gray-900">Juan Pérez</span>
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full min-h-[500px] text-center">
                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <svg
                            className="w-12 h-12 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Genera tu carta de presentación</h3>
                        <p className="text-gray-600 max-w-md">
                          Completa la configuración en el panel izquierdo y haz clic en "Generar carta con IA" para
                          crear tu carta personalizada.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
