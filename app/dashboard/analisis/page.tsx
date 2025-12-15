"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, FileText, Briefcase, Download, RefreshCw, Sparkles } from "lucide-react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"

export default function AnalisisCVPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-10 py-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 text-sm font-semibold">
              Panel
            </Link>
            <Link
              href="/dashboard/analisis"
              className="text-gray-900 text-sm font-semibold border-b-2 border-blue-600 pb-1"
            >
              Análisis
            </Link>
            <Link href="#" className="text-gray-600 hover:text-blue-600 text-sm font-semibold">
              Historial
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
              <button className="px-2 py-0.5 text-xs font-bold rounded bg-white text-blue-600 shadow-sm">ES</button>
              <button className="px-2 py-0.5 text-xs font-medium rounded text-gray-500 hover:text-gray-700">EN</button>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm">Exportar PDF</Button>
            <div className="w-9 h-9 bg-gray-200 rounded-full"></div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-20 py-8 max-w-[1280px] mx-auto">
            {/* Title Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Análisis de CV</h1>
                  <p className="text-gray-500 text-sm">
                    Optimizando para el rol de{" "}
                    <span className="text-gray-900 font-semibold">Senior Product Designer</span>.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wide">Optimizado para ATS</span>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="relative flex justify-between items-center w-full max-w-3xl mx-auto mt-6">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-0 rounded-full"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-green-600 -z-0 rounded-full"></div>

                <div className="flex flex-col items-center gap-2 z-10 bg-white px-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-600 text-white shadow-sm ring-4 ring-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-green-700">Subir CV</span>
                </div>

                <div className="flex flex-col items-center gap-2 z-10 bg-white px-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-600 text-white shadow-sm ring-4 ring-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-green-700">Oferta laboral</span>
                </div>

                <div className="flex flex-col items-center gap-2 z-10 bg-white px-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white shadow-sm ring-4 ring-white">
                    <span className="text-sm font-bold">3</span>
                  </div>
                  <span className="text-xs font-bold text-blue-600">Resultados</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {/* Left Sidebar */}
              <div className="col-span-4 flex flex-col gap-6">
                {/* ATS Score Card */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm relative overflow-hidden group">
                  <div className="absolute -right-6 -top-6 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Sparkles className="w-36 h-36 text-blue-600" />
                  </div>
                  <h3 className="text-xs uppercase tracking-wider text-gray-500 font-bold mb-4 flex items-center gap-2">
                    Score ATS
                    <AlertTriangle className="w-4 h-4 text-gray-400" />
                  </h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-6xl font-black text-gray-900 tracking-tighter">72</span>
                    <span className="text-lg text-gray-400 font-medium mb-1">/ 100</span>
                  </div>
                  <div className="bg-orange-50 border border-orange-100 rounded-lg p-3 mb-6">
                    <p className="text-orange-600 font-medium text-xs flex items-start gap-2 leading-relaxed">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      Buen comienzo, pero faltan habilidades técnicas clave para el rol.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-gray-600">Palabras clave</span>
                        <span className="text-gray-900">65%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 w-[65%] rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-gray-600">Formato</span>
                        <span className="text-gray-900">95%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[95%] rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-gray-600">Impacto</span>
                        <span className="text-gray-900">50%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-500 w-[50%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CV File Card */}
                <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4 transition-all hover:shadow-md cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-600 group-hover:bg-red-100 transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">Alejandro_CV_2023.pdf</p>
                    <p className="text-xs text-gray-500">Subido hace 2 min • 1.2 MB</p>
                  </div>
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>

                {/* Target Role Card */}
                <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-all">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Briefcase className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Rol objetivo</span>
                    </div>
                    <button className="text-xs text-blue-600 font-bold hover:underline">Cambiar</button>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Senior Product Designer (Remoto)</p>
                    <p className="text-xs text-gray-500 mt-1">TechCorp Inc. • LATAM / Remoto</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <Badge>Figma</Badge>
                    <Badge>Design Systems</Badge>
                    <Badge>+8 más</Badge>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="col-span-8 flex flex-col gap-6">
                {/* Tabs */}
                <Tabs
                  defaultValue="optimizacion"
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm"
                >
                  <TabsList className="flex overflow-x-auto">
                    <TabsTrigger
                      value="optimizacion"
                      className="flex items-center gap-2 py-4 px-4 text-sm font-bold whitespace-nowrap transition-colors"
                    >
                      <Sparkles className="w-5 h-5" />
                      Optimización
                    </TabsTrigger>
                    <TabsTrigger
                      value="match"
                      className="flex items-center gap-2 py-4 px-4 text-sm font-medium whitespace-nowrap transition-colors"
                    >
                      <AlertTriangle className="w-5 h-5" />
                      Match de palabras clave
                      <Badge variant="destructive">4</Badge>
                    </TabsTrigger>
                    <TabsTrigger
                      value="preview"
                      className="flex items-center gap-2 py-4 px-4 text-sm font-medium whitespace-nowrap transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                      Vista previa PDF
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="optimizacion">{/* Optimización Tab Content */}</TabsContent>
                  <TabsContent value="match">{/* Match Tab Content */}</TabsContent>
                  <TabsContent value="preview">{/* Preview Tab Content */}</TabsContent>
                </Tabs>

                {/* Missing Skills Alert */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-white rounded-full text-blue-600 shrink-0 shadow-sm">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 font-bold text-sm mb-1">Skills críticas faltantes</h4>
                      <p className="text-gray-600 text-sm mb-3">
                        La descripción del puesto enfatiza estas habilidades pero no se encuentran claramente en tu CV.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:border-blue-600 text-gray-700 text-xs font-semibold transition-all shadow-sm hover:shadow group">
                          <Sparkles className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                          Prototipado
                        </Button>
                        <Button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:border-blue-600 text-gray-700 text-xs font-semibold transition-all shadow-sm hover:shadow group">
                          <Sparkles className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                          Agile/Scrum
                        </Button>
                        <Button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:border-blue-600 text-gray-700 text-xs font-semibold transition-all shadow-sm hover:shadow group">
                          <Sparkles className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                          Pruebas de usuario
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Improvement Suggestions */}
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                      Sugerencias de mejora
                      <Badge>2</Badge>
                    </h3>
                    <Button className="text-blue-600 text-sm font-semibold hover:underline">Aplicar todo</Button>
                  </div>

                  {/* Professional Summary Suggestion */}
                  <Card className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="px-5 py-3 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-gray-500" />
                        <span className="text-sm font-bold text-gray-800">Resumen Profesional</span>
                      </div>
                      <Badge variant="warning">Impacto Débil</Badge>
                    </div>
                    <div className="p-5 grid md:grid-cols-2 gap-6 relative">
                      <div className="hidden md:block absolute top-4 bottom-4 left-1/2 w-px bg-gray-100"></div>

                      {/* Original */}
                      <div className="flex flex-col gap-2">
                        <p className="text-xs uppercase tracking-wider text-gray-500 font-bold mb-1">Original</p>
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <p className="text-sm text-gray-600 leading-relaxed line-through decoration-gray-400/50 decoration-2">
                            UX Designer con 5 años de experiencia diseñando sitios web. Habilidad en Figma y Adobe.
                            Buscando un trabajo remoto en una buena compañía.
                          </p>
                        </div>
                      </div>

                      {/* Optimized */}
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs uppercase tracking-wider text-emerald-600 font-bold flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Optimizado por IA
                          </p>
                          <Button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                          <p className="text-sm text-gray-800 leading-relaxed">
                            <span className="font-semibold text-emerald-700 bg-emerald-100 px-1 rounded">
                              Senior Product Designer
                            </span>{" "}
                            con +5 años liderando UX integral para plataformas web escalables. Experto en{" "}
                            <span className="font-semibold text-emerald-700 bg-emerald-100 px-1 rounded">
                              Design Systems (Figma)
                            </span>{" "}
                            y reducción de churn del 15% mediante iteraciones basadas en datos. Buscando rol de
                            liderazgo remoto.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 border-t border-gray-100 p-3 flex justify-end">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
                        <Sparkles className="w-4 h-4 mr-1" />
                        Aceptar cambio
                      </Button>
                    </div>
                  </Card>

                  {/* Experience Suggestion */}
                  <Card className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="px-5 py-3 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-gray-500" />
                        <span className="text-sm font-bold text-gray-800">Experiencia: App Fintech</span>
                      </div>
                      <Badge variant="warning">Faltan métricas</Badge>
                    </div>
                    <div className="p-5 grid md:grid-cols-2 gap-6 relative">
                      <div className="hidden md:block absolute top-4 bottom-4 left-1/2 w-px bg-gray-100"></div>

                      {/* Original */}
                      <div className="flex flex-col gap-2">
                        <p className="text-xs uppercase tracking-wider text-gray-500 font-bold mb-1">Original</p>
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <ul className="list-disc list-outside ml-4 text-sm text-gray-600 leading-relaxed space-y-2 opacity-70">
                            <li>Responsable de diseñar la interfaz de la aplicación móvil.</li>
                            <li>Trabajé con desarrolladores para implementar funciones.</li>
                          </ul>
                        </div>
                      </div>

                      {/* Optimized */}
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs uppercase tracking-wider text-emerald-600 font-bold flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Optimizado por IA
                          </p>
                          <Button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 transition-colors">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                          <ul className="list-disc list-outside ml-4 text-sm text-gray-800 leading-relaxed space-y-2">
                            <li>
                              Lideré el rediseño de UI para App Fintech,{" "}
                              <span className="font-semibold text-emerald-700 bg-emerald-100 px-1 rounded">
                                mejorando retención en 20%
                              </span>
                              .
                            </li>
                            <li>
                              Colaboré en entorno Agile con 5 desarrolladores para lanzar 3 features principales antes
                              de fecha.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 border-t border-gray-100 p-3 flex justify-end">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
                        <Sparkles className="w-4 h-4 mr-1" />
                        Aceptar cambio
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
