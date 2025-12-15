"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Calendar,
  MapPin,
  DollarSign,
  MoreVertical,
  Plus,
  Filter,
  Search,
  TrendingUp,
  Clock,
  Briefcase,
} from "lucide-react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"

export default function SeguimientoPage() {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      <DashboardSidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-slate-950 h-full">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-10">
          {/* Mobile Menu */}
          <button className="md:hidden p-2 -ml-2 text-slate-600 dark:text-slate-300">
            <Briefcase className="h-6 w-6" />
          </button>

          {/* Search */}
          <div className="flex flex-1 max-w-md ml-4 md:ml-0">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por empresa, puesto o palabra clave..."
                className="pl-10 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 ml-6">
            <button className="relative p-2 text-slate-500 hover:text-blue-600 transition-colors">
              <Clock className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900" />
            </button>
            <Button className="hidden md:flex items-center gap-2">
              <Plus className="h-5 w-5" />
              <span>Agregar postulación</span>
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Page Title & Toolbar */}
          <div className="px-6 py-6 flex-shrink-0">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Tablero de Seguimiento
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Gestiona tu búsqueda de trabajo remoto en LATAM y USA.
                </p>
              </div>

              {/* Mobile Add Button */}
              <Button className="md:hidden w-full">
                <Plus className="h-5 w-5 mr-2" />
                Agregar postulación
              </Button>
            </div>

            {/* Filters Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap bg-transparent">
                  <Filter className="h-4 w-4" />
                  Filtros
                </Button>
                <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1" />
                <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap bg-transparent">
                  <TrendingUp className="h-4 w-4" />
                  Fecha reciente
                </Button>
                <Button variant="ghost" size="sm" className="whitespace-nowrap">
                  Solo Remoto
                </Button>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <span className="text-xs text-slate-500 font-medium hidden sm:block">Vista:</span>
                <button className="p-1.5 bg-slate-200 dark:bg-slate-700 rounded text-slate-800 dark:text-white">
                  <Briefcase className="h-5 w-5" />
                </button>
                <button className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Kanban Board */}
          <div className="flex-1 overflow-x-auto overflow-y-hidden px-6 pb-6">
            <div className="flex h-full gap-5 min-w-full w-max">
              {/* Column 1: Postulado */}
              <div className="flex flex-col w-[320px] h-full flex-shrink-0 bg-slate-100/50 dark:bg-slate-800/50 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                <div className="p-3 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                    <h3 className="font-bold text-slate-700 dark:text-slate-200 text-sm tracking-wide">Postulado</h3>
                    <Badge className="text-xs font-bold px-2 py-0.5 rounded-full">3</Badge>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-3">
                  {/* Card 1 */}
                  <Card className="group relative bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-grab">
                    <CardContent className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg border border-slate-100 dark:border-slate-600 bg-white dark:bg-slate-700 flex items-center justify-center p-1">
                          <div className="w-full h-full bg-red-500 rounded" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
                            Senior Frontend Dev
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Airbnb</p>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-5 w-5 text-slate-400" />
                      </button>
                    </CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="success" className="text-[10px] font-semibold tracking-wide">
                        REMOTO
                      </Badge>
                      <Badge variant="default" className="text-[10px] font-semibold tracking-wide">
                        USD
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Hace 2 días</span>
                      </div>
                    </div>
                  </Card>

                  {/* Card 2 */}
                  <Card className="group relative bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-grab">
                    <CardContent className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg border border-slate-100 dark:border-slate-600 bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
                          N
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
                            Product Designer
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Nubank</p>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-5 w-5 text-slate-400" />
                      </button>
                    </CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="warning" className="text-[10px] font-semibold tracking-wide">
                        LATAM
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Hace 4 días</span>
                      </div>
                    </div>
                  </Card>

                  {/* Card 3 */}
                  <Card className="group relative bg-white dark:bg-slate-800 opacity-75 hover:opacity-100 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all cursor-grab">
                    <CardContent className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                          D
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
                            DevOps Engineer
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Deel</p>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-5 w-5 text-slate-400" />
                      </button>
                    </CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="default" className="text-[10px] font-semibold tracking-wide">
                        EST TIME
                      </Badge>
                      <Badge variant="default" className="text-[10px] font-semibold tracking-wide">
                        USD
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Ayer</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Column 2: En Proceso */}
              <div className="flex flex-col w-[320px] h-full flex-shrink-0 bg-slate-100/50 dark:bg-slate-800/50 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                <div className="p-3 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                    <h3 className="font-bold text-slate-700 dark:text-slate-200 text-sm tracking-wide">En Proceso</h3>
                    <Badge className="text-xs font-bold px-2 py-0.5 rounded-full">2</Badge>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-3">
                  {/* Card 4 */}
                  <Card className="group relative bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-grab">
                    <CardContent className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg border border-slate-100 dark:border-slate-600 bg-white dark:bg-slate-700 flex items-center justify-center p-1">
                          <div className="w-full h-full bg-blue-600 rounded" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">Tech Lead</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">GlobalLogic</p>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-5 w-5 text-slate-400" />
                      </button>
                    </CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="success" className="text-[10px] font-semibold tracking-wide">
                        REMOTO
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>Recruiter contactó</span>
                      </div>
                    </div>
                  </Card>

                  {/* Card 5 */}
                  <Card className="group relative bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-grab">
                    <CardContent className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold text-sm">
                          M
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
                            Full Stack Eng
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Mercado Libre</p>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-5 w-5 text-slate-400" />
                      </button>
                    </CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="warning" className="text-[10px] font-semibold tracking-wide">
                        HÍBRIDO
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <DollarSign className="h-3.5 w-3.5" />
                        <span>Prueba técnica</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Column 3: Entrevista */}
              <div className="flex flex-col w-[320px] h-full flex-shrink-0 bg-blue-50/50 dark:bg-slate-800/50 rounded-xl border border-blue-100 dark:border-blue-900/30">
                <div className="p-3 flex items-center justify-between border-b border-blue-100 dark:border-blue-900/30">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-purple-500 animate-pulse" />
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm tracking-wide">Entrevista</h3>
                    <Badge className="text-xs font-bold px-2 py-0.5 rounded-full">1</Badge>
                  </div>
                  <button className="text-blue-400 hover:text-blue-600 dark:hover:text-blue-300">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-3">
                  {/* Card 6 */}
                  <Card className="group relative bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md border-l-4 border-l-purple-500 border-y border-r border-slate-200 dark:border-slate-700 hover:shadow-lg hover:border-r-purple-300 transition-all cursor-grab">
                    <CardContent className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg border border-slate-100 dark:border-slate-600 bg-green-600 flex items-center justify-center p-1">
                          <div className="w-full h-full bg-white rounded-full" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
                            Backend Engineer
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Spotify</p>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-5 w-5 text-slate-400" />
                      </button>
                    </CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="default" className="text-[10px] font-semibold tracking-wide">
                        EST TIME
                      </Badge>
                      <Badge variant="success" className="text-[10px] font-semibold tracking-wide">
                        REMOTO
                      </Badge>
                    </div>

                    {/* Interview Info */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded mb-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-300">
                        <MapPin className="h-4 w-4" />
                        <span>Mañana, 10:00 AM</span>
                      </div>
                      <p className="text-[10px] text-blue-600 dark:text-blue-400 ml-6 mt-0.5">
                        Entrevista Técnica con Lead
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-orange-500 font-medium">
                        <Clock className="h-3.5 w-3.5" />
                        <span>Prioridad Alta</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Column 4: Oferta / Cerrado */}
              <div className="flex flex-col w-[320px] h-full flex-shrink-0 bg-slate-100/50 dark:bg-slate-800/50 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                <div className="p-3 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                    <h3 className="font-bold text-slate-700 dark:text-slate-200 text-sm tracking-wide">
                      Oferta / Cerrado
                    </h3>
                    <Badge className="text-xs font-bold px-2 py-0.5 rounded-full">1</Badge>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-3">
                  {/* Card 7 */}
                  <Card className="group relative bg-white dark:bg-slate-800 opacity-75 hover:opacity-100 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all cursor-grab">
                    <CardContent className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-800 flex items-center justify-center text-white font-bold text-sm">
                          U
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight line-through decoration-slate-400">
                            UX Researcher
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Uber</p>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="h-5 w-5 text-slate-400" />
                      </button>
                    </CardContent>
                    <div className="flex items-center gap-2 mb-3 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded w-fit">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                      <span className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase">Rechazado</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Hace 1 semana</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
