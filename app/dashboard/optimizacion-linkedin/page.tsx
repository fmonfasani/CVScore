"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Button } from "@/components/ui/button"
import {
  Sparkles,
  Bell,
  Settings,
  Info,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  LinkIcon,
  ArrowRight,
  LightbulbIcon,
} from "lucide-react"

export default function OptimizacionLinkedinPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top NavBar */}
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-gray-200 bg-white px-6 py-3 lg:px-10">
          <div className="flex items-center gap-4 text-gray-900">
            <div className="size-8 flex items-center justify-center text-blue-600">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM8.339 18.337H5.667v-8.59h2.672v8.59zM7.003 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096zm11.335 9.763h-2.669V14.16c0-.996-.018-2.277-1.388-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248h-2.667v-8.59h2.56v1.174h.037c.355-.675 1.227-1.387 2.524-1.387 2.7 0 3.2 1.778 3.2 4.091v4.71z" />
              </svg>
            </div>
            <h2 className="text-gray-900 text-lg font-bold leading-tight tracking-tight">CVScore</h2>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <div className="hidden md:flex items-center gap-9">
              <a
                className="text-gray-900 text-sm font-medium leading-normal hover:text-blue-600 transition-colors"
                href="/dashboard"
              >
                Dashboard
              </a>
              <a
                className="text-gray-900 text-sm font-medium leading-normal hover:text-blue-600 transition-colors"
                href="/dashboard/analisis"
              >
                CV
              </a>
              <a className="text-blue-600 text-sm font-bold leading-normal" href="/dashboard/optimizacion-linkedin">
                LinkedIn
              </a>
              <a
                className="text-gray-900 text-sm font-medium leading-normal hover:text-blue-600 transition-colors"
                href="/dashboard/seguimiento"
              >
                Ofertas
              </a>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center justify-center overflow-hidden rounded-lg size-10 bg-gray-100 text-gray-900 hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center overflow-hidden rounded-lg size-10 bg-gray-100 text-gray-900 hover:bg-gray-200 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 border border-gray-200 bg-gradient-to-br from-blue-400 to-blue-600"></div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-5">
            <div className="flex flex-col max-w-[1200px] flex-1 gap-6">
              {/* Breadcrumbs */}
              <div className="flex flex-wrap gap-2 px-4">
                <a className="text-blue-600 text-sm font-medium leading-normal hover:underline" href="/dashboard">
                  Inicio
                </a>
                <span className="text-blue-600 text-sm font-medium leading-normal">/</span>
                <a className="text-blue-600 text-sm font-medium leading-normal hover:underline" href="#">
                  Optimizaciones
                </a>
                <span className="text-blue-600 text-sm font-medium leading-normal">/</span>
                <span className="text-gray-900 text-sm font-medium leading-normal">LinkedIn</span>
              </div>

              {/* Page Heading */}
              <div className="flex flex-wrap justify-between gap-4 px-4">
                <div className="flex min-w-72 flex-col gap-2">
                  <h1 className="text-gray-900 text-3xl md:text-4xl font-black leading-tight tracking-tight">
                    Optimización de LinkedIn
                  </h1>
                  <p className="text-gray-600 text-base font-normal leading-normal max-w-2xl">
                    Mejorá tu visibilidad ante recruiters de empresas tech y asegurá tu próximo rol remoto en LATAM o
                    USA.
                  </p>
                </div>
                <div className="flex items-center">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-sm flex items-center gap-2 transition-all">
                    <Sparkles className="w-5 h-5" />
                    <span>Optimizar Perfil con IA</span>
                  </Button>
                </div>
              </div>

              {/* Main Grid Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-4 pb-12">
                {/* Left Column (Analysis & Diagnostics) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                  {/* Score Card */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-900 text-lg font-bold leading-normal">Fuerza del Perfil</p>
                          <p className="text-gray-600 text-sm">
                            Nivel actual: <span className="font-semibold text-orange-500">Intermedio</span>
                          </p>
                        </div>
                        <div className="text-3xl font-black text-gray-900">65%</div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-blue-400 h-3 rounded-full transition-all duration-500"
                          style={{ width: "65%" }}
                        ></div>
                      </div>
                      <div className="flex gap-2 items-start mt-1">
                        <Info className="text-blue-600 w-5 h-5 shrink-0 mt-0.5" />
                        <p className="text-gray-600 text-sm leading-relaxed">
                          Tu perfil está por encima del promedio, pero aún tiene margen de mejora en{" "}
                          <strong>Titular</strong> y <strong>Skills</strong> para pasar los filtros ATS automatizados.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Priority Card */}
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                    <div
                      className="relative bg-cover bg-center flex flex-col justify-end min-h-[220px] md:min-h-[260px]"
                      style={{
                        backgroundImage: `linear-gradient(0deg, rgba(10, 102, 194, 0.9) 0%, rgba(10, 102, 194, 0.4) 100%), url('/placeholder.svg?height=300&width=600')`,
                      }}
                    >
                      <div className="p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="flex flex-col gap-2">
                          <div className="inline-flex w-fit items-center gap-1 rounded-md bg-white/20 px-2 py-1 text-xs font-bold text-white uppercase tracking-wider backdrop-blur-md">
                            <AlertTriangle className="w-4 h-4" />
                            Prioridad Alta
                          </div>
                          <h3 className="text-white text-2xl font-bold leading-tight">
                            Diagnóstico de Titular (Headline)
                          </h3>
                          <p className="text-white/90 text-sm md:text-base font-medium leading-normal max-w-md">
                            Tu titular actual es genérico. Los perfiles con titulares optimizados reciben 2.5x más
                            visitas de recruiters.
                          </p>
                        </div>
                        <Button className="shrink-0 bg-white text-blue-600 hover:bg-gray-100 text-sm font-bold shadow-sm transition-colors">
                          <span>Generar nuevo titular</span>
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Diagnostic Grid */}
                  <h3 className="text-gray-900 text-xl font-bold mt-2">Detalle por Sección</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Card: About */}
                    <div className="flex flex-col p-5 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className="size-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-700">
                            <AlertTriangle className="w-5 h-5" />
                          </div>
                          <span className="font-bold text-gray-900">Acerca de (About)</span>
                        </div>
                        <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          Impacto Medio
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 flex-grow">
                        Buen uso de keywords, pero falta estructura narrativa y un llamado a la acción claro al final.
                      </p>
                      <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline self-start">
                        Reescribir con IA <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Card: Experience */}
                    <div className="flex flex-col p-5 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className="size-8 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                          <span className="font-bold text-gray-900">Experiencia</span>
                        </div>
                        <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          Impacto Bajo
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 flex-grow">
                        Las descripciones de tus roles están bien detalladas. Sugerimos agregar métricas cuantificables.
                      </p>
                      <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline self-start">
                        Ver sugerencias <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Card: Skills */}
                    <div className="flex flex-col p-5 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className="size-8 rounded-full bg-red-100 flex items-center justify-center text-red-700">
                            <XCircle className="w-5 h-5" />
                          </div>
                          <span className="font-bold text-gray-900">Skills & Aptitudes</span>
                        </div>
                        <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          Impacto Alto
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 flex-grow">
                        Faltan 5 habilidades críticas demandadas en roles remotos actuales para tu perfil.
                      </p>
                      <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline self-start">
                        Agregar Skills faltantes <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Card: URL */}
                    <div className="flex flex-col p-5 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <LinkIcon className="w-5 h-5" />
                          </div>
                          <span className="font-bold text-gray-900">URL del Perfil</span>
                        </div>
                        <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          Impacto Bajo
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 flex-grow">
                        Tu URL personalizada está correcta y es fácil de compartir en tu CV.
                      </p>
                      <div className="flex items-center gap-2 text-green-600 text-sm font-medium self-start">
                        <CheckCircle2 className="w-4 h-4" /> Optimizado
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column (Sidebar & Actions) */}
                <div className="flex flex-col gap-6">
                  {/* AI CTA Sidebar */}
                  <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="size-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-gray-900 text-base font-bold">Optimización Total</h3>
                        <p className="text-xs text-gray-600 mt-1">
                          Deja que nuestra IA reescriba todo tu perfil en minutos.
                        </p>
                      </div>
                    </div>
                    <Button className="w-full rounded-lg h-10 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-sm transition-colors">
                      Aplicar todo con IA
                    </Button>
                  </div>

                  {/* Recommendations List */}
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="text-gray-900 font-bold text-base">Recomendaciones Rápidas</h3>
                    </div>
                    <div className="flex flex-col divide-y divide-gray-200">
                      {/* Item 1 */}
                      <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                        <div className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-gray-400 group-hover:text-blue-600 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-1">Banner de fondo</p>
                            <p className="text-xs text-gray-500">Usar un banner personalizado aumenta la confianza.</p>
                          </div>
                        </div>
                      </div>

                      {/* Item 2 */}
                      <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                        <div className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-gray-400 group-hover:text-blue-600 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                            />
                          </svg>
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-1">Perfil en Inglés</p>
                            <p className="text-xs text-gray-500">Crítico para trabajos remotos en USA.</p>
                          </div>
                        </div>
                      </div>

                      {/* Item 3 */}
                      <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                        <div className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-gray-400 group-hover:text-blue-600 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-1">Networking</p>
                            <p className="text-xs text-gray-500">Te faltan conectar con 15 recruiters clave.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-3">
                      <button className="w-full py-2 text-sm font-medium text-blue-600 hover:bg-gray-50 rounded-lg transition-colors">
                        Ver todas las sugerencias
                      </button>
                    </div>
                  </div>

                  {/* Context Helper */}
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-xs text-blue-800 font-medium leading-relaxed">
                      <LightbulbIcon className="w-4 h-4 inline-block align-middle mr-1" />
                      <strong>Tip Pro:</strong> Los reclutadores suelen buscar por cargo, no por aptitud. Asegúrate de
                      que tu título coincida con el puesto que buscas (ej: "React Developer").
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
