"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import { Camera, LinkIcon, Globe, Bell, Zap } from "lucide-react"

export default function ConfiguracionPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar />

      <main className="flex-1 p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Configuración de la Cuenta</h1>
            <p className="text-sm text-gray-500">
              Gestiona tu información personal, seguridad y preferencias de la plataforma.
            </p>
          </div>

          {/* Información Personal */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Información Personal</h3>
            </div>
            <div className="p-8 space-y-8">
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <div className="relative group cursor-pointer">
                  <Avatar className="w-28 h-28 border-4 border-gray-50 shadow-md">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" />
                    <AvatarFallback>CR</AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex flex-col gap-3 flex-1 text-center sm:text-left">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">Carlos Rodriguez</p>
                    <p className="text-base text-gray-600">Desarrollador Full Stack Senior</p>
                    <p className="text-sm text-gray-400 mt-1">Buenos Aires, Argentina (GMT-3)</p>
                  </div>
                  <div className="flex gap-3 justify-center sm:justify-start">
                    <Button variant="secondary" className="bg-gray-100 hover:bg-gray-200 text-gray-900">
                      Cambiar Foto
                    </Button>
                    <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent">
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>

              {/* Inputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input id="name" defaultValue="Carlos Rodriguez" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input id="email" type="email" defaultValue="carlos.rodriguez@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Cargo / Título Profesional</Label>
                  <Input id="title" defaultValue="Desarrollador Full Stack" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">URL de LinkedIn</Label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input id="linkedin" className="pl-10" defaultValue="linkedin.com/in/carlos-rodriguez" />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="bio">Sobre Mí (Extracto)</Label>
                <Textarea
                  id="bio"
                  className="min-h-[100px] resize-y"
                  defaultValue="Desarrollador con más de 5 años de experiencia en React y Node.js. Apasionado por crear soluciones escalables y eficientes para el mercado latinoamericano."
                  placeholder="Escribe un breve resumen de tu perfil profesional..."
                />
              </div>
            </div>
          </div>

          {/* Preferencias & Configuración Regional */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Idioma y Región */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-gray-900">Idioma y Región</h3>
                </div>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="language">Idioma de la Interfaz</Label>
                  <select
                    id="language"
                    className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="es">Español (Latinoamérica)</option>
                    <option value="en">English (US)</option>
                    <option value="pt">Português (Brasil)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Zona Horaria</Label>
                  <select
                    id="timezone"
                    className="flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="gmt-3">(GMT-03:00) Buenos Aires</option>
                    <option value="gmt-5">(GMT-05:00) Bogotá, Lima, Quito</option>
                    <option value="gmt-6">(GMT-06:00) Ciudad de México</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Notificaciones */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-gray-900">Notificaciones</h3>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-gray-900">Alertas de Empleo</p>
                    <p className="text-xs text-gray-500">Recibe nuevos empleos que coincidan con tu perfil.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-gray-900">Boletín Semanal</p>
                    <p className="text-xs text-gray-500">Consejos de carrera y tendencias del mercado.</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-gray-900">Mensajes de Reclutadores</p>
                    <p className="text-xs text-gray-500">Notificarme cuando una empresa vea mi perfil.</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          </div>

          {/* Integraciones */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Integraciones</h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {/* LinkedIn Integration */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4 w-full">
                  <div className="w-12 h-12 rounded bg-white flex items-center justify-center border border-gray-200 p-2">
                    <svg className="w-full h-full" viewBox="0 0 24 24" fill="#0077B5">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-gray-900">LinkedIn</p>
                    <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                      <span className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                      Conectado como Carlos Rodriguez
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                >
                  Desconectar
                </Button>
              </div>

              {/* Google Calendar Integration */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4 w-full">
                  <div className="w-12 h-12 rounded bg-white flex items-center justify-center border border-gray-200 p-2">
                    <svg className="w-full h-full" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M18.316 5.684H24v12.632h-5.684V5.684zm-6.316 0h5.684v12.632h-5.684V5.684zM5.684 5.684H12v12.632H5.684V5.684zM0 5.684h5.684v12.632H0V5.684z"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-gray-900">Google Calendar</p>
                    <p className="text-xs text-gray-500">Sincroniza entrevistas automáticamente.</p>
                  </div>
                </div>
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">Conectar</Button>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="sticky bottom-4 z-10 flex justify-end gap-4 bg-white/80 backdrop-blur-md p-4 rounded-xl border border-gray-200 shadow-lg">
            <Button variant="ghost" className="text-gray-600 hover:bg-gray-100">
              Cancelar
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md">
              <span className="mr-2">💾</span>
              Guardar Cambios
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
