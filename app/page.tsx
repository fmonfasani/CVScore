import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  FileText,
  Target,
  DollarSign,
  Star,
  CheckCircle,
  Menu,
  Upload,
  Edit,
  MapPin,
  Briefcase,
  Plus,
  ArrowRight,
  Sparkles,
  MessageSquare,
  BarChart3,
  Users,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Play,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import { FadeIn } from "@/components/fade-in"
import { ResumeCarousel } from "@/components/resume-carousel"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <FileText className="text-white" size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tight text-gray-900">CVScore</span>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-blue-500 font-medium transition-colors">
                Plantillas
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-500 font-medium transition-colors">
                Ejemplos
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-500 font-medium transition-colors">
                Recursos
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-500 font-medium transition-colors">
                Precios
              </a>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login" className="text-gray-600 hover:text-blue-500 font-medium px-4">
                Iniciar sesión
              </Link>
              <Link href="/register">
                <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  Empezar
                </Button>
              </Link>
            </div>

            <button className="md:hidden text-gray-600 hover:text-blue-500 p-2">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="min-h-screen flex items-center relative overflow-hidden bg-fixed bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')" 
        }}
      >
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px]"></div>
        
        <div
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: "radial-gradient(#bae6fd 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        ></div>

        <div className="absolute top-20 right-0 w-[800px] h-[800px] bg-blue-100/40 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-sky-50/60 rounded-full blur-[80px] -z-10 -translate-x-1/2 translate-y-1/4"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
            <FadeIn delay={100} className="text-center lg:text-left space-y-8 max-w-2xl mx-auto lg:mx-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-blue-100 text-blue-500 text-sm font-semibold mb-2 shadow-sm">
                <Star className="text-blue-500 fill-blue-500" size={16} />
                <span>#1 Creador de Currículums Valorado</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
                Este creador de currículums te hace{" "}
                <span className="bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text text-transparent">
                  conseguir empleo
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Crea un currículum profesional en minutos con nuestro constructor potenciado por IA. Destaca entre la
                multitud y consigue tu trabajo soñado más rápido.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <Link href="/register">
                  <Button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 rounded-xl font-bold text-lg shadow-xl shadow-blue-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
                    <Edit size={20} />
                    Crear mi currículum
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    variant="outline"
                    className="border-2 border-blue-100 hover:border-blue-500 hover:text-blue-500 px-8 py-6 rounded-xl font-bold text-lg shadow-sm flex items-center justify-center gap-2 bg-white w-full sm:w-auto"
                  >
                    <Upload size={20} />
                    Subir currículum
                  </Button>
                </Link>
              </div>

              <div className="pt-6 flex items-center justify-center lg:justify-start gap-6 text-sm">
                <div className="flex -space-x-3">
                  <img
                    src="/images/0.png"
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/images/1.png"
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/images/2.png"
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-50 flex items-center justify-center text-xs font-bold text-blue-500">
                    +2k
                  </div>
                </div>
                <div className="text-gray-600">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={16} />
                    ))}
                  </div>
                  <span className="font-medium">Amado por usuarios en todo el mundo</span>
                </div>
              </div>
            </FadeIn>

            {/* Resume Stack Animation */}
            <FadeIn delay={300} className="relative lg:ml-auto w-full max-w-[600px] mx-auto mt-12 lg:mt-0">
               <ResumeCarousel />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-white py-8 border-y border-gray-100">
        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center">
            <div className="flex items-center gap-3 bg-blue-50 px-6 py-3 rounded-full border border-blue-100">
              <Sparkles className="text-blue-500" size={20} />
              <p className="text-lg font-medium text-gray-600">
                <span className="text-blue-500 font-bold text-2xl mx-1">20,496</span> currículums creados hoy
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Key Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-gray-100 pb-16">
            <div className="p-6 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4 text-gray-700">
                <Sparkles size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Un borrador en 10 minutos</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                El constructor con IA es 10 veces más rápido que hacerlo por tu cuenta.
              </p>
            </div>

            <div className="p-6 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4 text-gray-700">
                <CheckCircle size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Cero errores</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                No te estreses por las erratas; ¡tu perfil destacará!
              </p>
            </div>

            <div className="p-6 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4 text-gray-700">
                <Target size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Plantillas ATS</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Tu currículum será 100% compatible. Los reclutadores te verán.
              </p>
            </div>

            <div className="p-6 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4 text-gray-700">
                <DollarSign size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Gana 7% más</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Podemos ayudarte a negociar un salario inicial más alto.
              </p>
            </div>
          </FadeIn>

          {/* Tools Section */}
          <div className="mt-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Cada herramienta que necesitas está aquí...
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Construye tu carrera con un conjunto de herramientas diseñadas para ayudarte a conseguir el trabajo.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
              <div className="w-full md:w-1/4 flex flex-col space-y-2">
                <button className="flex items-center gap-4 px-6 py-4 rounded-lg text-left text-gray-500 hover:bg-gray-50 transition-all group">
                  <Eye className="text-gray-400 group-hover:text-blue-500 transition-colors" size={24} />
                  <span className="font-medium group-hover:text-gray-900">1. Hazte notar</span>
                </button>
                <button className="flex items-center gap-4 px-6 py-4 rounded-lg text-left text-gray-500 hover:bg-gray-50 transition-all group">
                  <Briefcase className="text-gray-400 group-hover:text-blue-500 transition-colors" size={24} />
                  <span className="font-medium group-hover:text-gray-900">2. Consigue el trabajo</span>
                </button>
                <button className="flex items-center gap-4 px-6 py-4 rounded-lg text-left bg-blue-50 text-blue-500 border-l-4 border-blue-500 shadow-sm">
                  <DollarSign size={24} />
                  <span className="font-bold">3. Gana más dinero</span>
                </button>
                <button className="flex items-center gap-4 px-6 py-4 rounded-lg text-left text-gray-500 hover:bg-gray-50 transition-all group">
                  <TrendingUp className="text-gray-400 group-hover:text-blue-500 transition-colors" size={24} />
                  <span className="font-medium group-hover:text-gray-900">4. Asciende</span>
                </button>
              </div>

              <div className="w-full md:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-green-50 border-green-100 p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <MessageSquare className="text-green-600" size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Preparación para Entrevistas</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    Practica las preguntas clave para ser contratado. Elige entre los mejores empleadores del mundo y
                    recibe comentarios instantáneos.
                  </p>
                </Card>

                <Card className="bg-purple-50 border-purple-100 p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <BarChart3 className="text-purple-600" size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Analizador de Salarios</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    Gana un 7% más. Nuestro analizador de salarios te muestra si tu oferta de trabajo está acorde con el
                    mercado. ¡Negocia siempre!
                  </p>
                </Card>
              </div>
            </div>
          </div>

          {/* Companies Section */}
          <div className="border-t border-gray-100 mt-16 py-12 bg-gray-50 rounded-xl">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <p className="text-sm font-semibold text-gray-500 w-full md:w-auto text-center md:text-left">
                Nuestros candidatos han sido contratados en:
              </p>
              <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center">
                <span className="text-xl font-bold text-gray-400">Booking.com</span>
                <span className="text-xl font-bold text-gray-400">Apple</span>
                <span className="text-xl font-bold italic text-gray-400">DHL</span>
                <span className="text-xl font-bold text-gray-400">amazon</span>
                <span className="text-xl font-bold text-gray-400">accenture</span>
                <span className="text-xl font-bold text-gray-400 tracking-widest">KPMG</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Than Builder Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mucho más que un creador de currículums...
            </h2>
            <p className="text-gray-600 text-lg">
              Impulsa tu carrera con nuestro conjunto de herramientas inteligentes diseñadas para que te contraten más
              rápido.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-8 bg-blue-50 border-blue-100 hover:shadow-lg transition-shadow relative overflow-hidden">
              <div className="inline-flex items-center gap-1 mb-4 bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded">
                <Sparkles size={14} />
                <span>Potenciado por IA</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Guía paso a paso</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                No necesitas pensar mucho. Te guiamos a través de cada paso del proceso. Te mostramos qué agregar y
                dónde hacerlo. Es claro y simple.
              </p>
              <a href="#" className="inline-flex items-center text-blue-500 font-semibold text-sm hover:underline">
                Crear mi currículum
                <ChevronRight size={16} className="ml-1" />
              </a>

              <div className="mt-8 bg-white rounded-lg shadow-sm p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                    <CheckCircle size={14} />
                  </div>
                  <span className="text-sm font-medium text-gray-800">Paso 1 — Datos Personales</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center shadow-sm">
                    <CheckCircle size={14} />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">Paso 2 — Resumen Profesional</span>
                </div>
                <div className="pl-8 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>Paso 3 — Habilidades</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-2 py-1 bg-gray-50 border border-gray-200 rounded text-xs text-gray-600 flex items-center">
                      Gestión <Plus size={10} className="ml-1" />
                    </span>
                    <span className="px-2 py-1 bg-gray-50 border border-gray-200 rounded text-xs text-gray-600 flex items-center">
                      Liderazgo <Plus size={10} className="ml-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-blue-50 border-blue-100 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center gap-1 mb-4 bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded">
                <Sparkles size={14} />
                <span>Potenciado por IA</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">IA escribe por ti</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Habla por el micrófono y la IA corrige los errores. ¿Atascado? Haz clic para agregar frases que suenen
                profesionales.
              </p>

              <div className="mt-4 relative">
                <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
                  <div className="flex justify-between items-center mb-2 border-b border-gray-100 pb-2">
                    <span className="text-xs font-semibold uppercase text-gray-400">Resumen Profesional</span>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400 bg-gray-50 p-2 rounded border border-dashed border-gray-200">
                      Gerente de Desarrollo de Negocios experimentado y eficaz aportando...
                    </div>
                    <div className="bg-blue-50 p-2 rounded border border-blue-100 relative group cursor-pointer hover:bg-blue-100 transition-colors">
                      <p className="text-xs text-blue-800 leading-snug">
                        <span className="font-semibold">Sugerido:</span> Dedicado a crear un ambiente de trabajo
                        positivo...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-purple-50 border-purple-100 hover:shadow-lg transition-shadow relative overflow-hidden">
              <div className="inline-flex items-center gap-1 mb-4 bg-purple-100 text-purple-600 text-xs font-semibold px-2 py-1 rounded">
                <Sparkles size={14} />
                <span>Potenciado por IA</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cartas de presentación instantáneas</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Solo pega un enlace de trabajo. Creamos una carta de presentación a juego, usando tu currículum. ¡Listo
                en 2 minutos! Diseñado para impresionar a reclutadores.
              </p>
            </Card>

            <Card className="p-8 bg-blue-50 border-blue-100 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pega cualquier enlace de trabajo</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Simple y efectivo. Tenemos la fórmula que funciona para los reclutadores. Solo pega la descripción del
                trabajo y preconstruimos tu currículum para que coincida.
              </p>
              <a href="#" className="inline-flex items-center text-blue-500 font-semibold text-sm hover:underline">
                Adaptar mi currículum
                <ChevronRight size={16} className="ml-1" />
              </a>
            </Card>

            <Card className="md:col-span-2 p-8 bg-blue-50 border-blue-100 hover:shadow-lg transition-shadow">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Coincidencia con Reclutadores</h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                    Los reclutadores acuden a nosotros con vacantes que no pueden cubrir. Podemos emparejar tu
                    currículum con hasta 50 reclutadores a la semana. Cuando haya una coincidencia, te contactarán por
                    correo.
                  </p>
                  <a href="#" className="inline-flex items-center text-blue-500 font-semibold text-sm hover:underline">
                    Empezar a distribuir
                    <ChevronRight size={16} className="ml-1" />
                  </a>
                </div>
                <div className="flex justify-center items-center">
                  <div className="relative w-64 h-32">
                    <Users className="text-blue-500 opacity-20" size={120} />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-green-50 border-green-100 hover:shadow-lg transition-shadow text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">¿Necesitas consejo?</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                El 98% de nuestros clientes de coaching reciben una oferta de trabajo en 12 semanas.
              </p>
              <div className="flex justify-center -space-x-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-gray-500 border-2 border-white"></div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Plantillas de currículum probadas</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Usa las plantillas que prefieren los reclutadores. Descarga en Word o PDF.
            </p>
          </div>

          <div className="relative">
            <button className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 bg-blue-500 text-white rounded-full p-2 shadow-lg hover:bg-blue-600 transition-colors hidden md:flex items-center justify-center w-10 h-10">
              <ChevronLeft size={20} />
            </button>

            <div className="flex overflow-x-auto gap-6 pb-8 pt-4 snap-x snap-mandatory hide-scrollbar">
              {["Nivel Principiante", "Clásico", "Tradicional", "Profesional", "Prime ATS"].map((template, idx) => (
                <div key={idx} className="flex-none w-72 md:w-80 snap-center relative group">
                  {idx === 2 && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full z-20 border border-green-200 font-medium whitespace-nowrap">
                      Más de 2.500.000 usuarios eligieron esta plantilla
                    </div>
                  )}
                  <Card
                    className={`rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-[460px] flex flex-col items-center pt-6 ${
                      idx === 2 ? "border-2 border-blue-500/20 scale-[1.02]" : "border border-gray-200"
                    }`}
                  >
                    <div className="w-full px-6 flex-grow relative">
                      <div className="bg-white w-full h-full shadow-md transform transition-transform group-hover:scale-[1.02] origin-top p-4 text-[6px] text-gray-400 overflow-hidden">
                        <div className="w-full h-4 bg-gray-800 mb-4"></div>
                        <div className="w-1/3 h-2 bg-gray-300 mb-2"></div>
                        <div className="w-full h-1 bg-gray-200 mb-1"></div>
                        <div className="w-full h-1 bg-gray-200 mb-1"></div>
                      </div>
                      {idx === 2 ? (
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                          <Button className="bg-blue-500 text-white font-medium py-2.5 px-6 rounded-full shadow-lg hover:bg-blue-600">
                            Usar esta plantilla
                          </Button>
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/5 z-10 backdrop-blur-[1px]">
                          <Button className="bg-blue-500 text-white font-medium py-2.5 px-6 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                            Usar esta plantilla
                          </Button>
                        </div>
                      )}
                    </div>
                    <div className="py-4 w-full text-center border-t border-gray-100 bg-gray-50">
                      <h3 className={`font-medium ${idx === 2 ? "text-blue-500 font-bold" : "text-gray-900"}`}>
                        {template}
                      </h3>
                    </div>
                  </Card>
                </div>
              ))}
            </div>

            <button className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 bg-blue-500 text-white rounded-full p-2 shadow-lg hover:bg-blue-600 transition-colors hidden md:flex items-center justify-center w-10 h-10">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Coaching CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-20">
        <Card className="bg-blue-50 border-blue-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex -space-x-4 relative">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white bg-gray-300"></div>
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white bg-gray-400"></div>
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white bg-gray-500"></div>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-1">¿Necesitas un consejo?</h3>
              <p className="text-sm md:text-base text-gray-600">
                El 98% de nuestros clientes de coaching reciben una oferta de trabajo en 12 semanas.
              </p>
            </div>
          </div>
          <Button className="w-full md:w-auto bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow-sm">
            Encuentra tu coach
          </Button>
        </Card>
      </section>

      {/* Hero Interview Section */}
      <section className="bg-gradient-to-r from-[#202660] to-[#2a3270] text-white relative overflow-hidden">
        <div className="container mx-auto px-6 py-20 lg:py-24 relative z-10">
          <div className="flex justify-between items-center mb-12 text-blue-200">
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition">
                <ChevronLeft size={16} />
              </button>
              <span className="font-medium bg-white text-[#202660] px-2 py-1 rounded text-xs font-bold">02</span>
            </div>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                Consigue la entrevista con ejemplos de currículum profesionales
              </h1>
              <p className="text-blue-100 text-lg mb-8 font-light max-w-lg leading-relaxed">
                Impresiona a empleadores y reclutadores. Elige entre cientos de ejemplos de currículums diseñados
                profesionalmente. Descarga en Word o PDF.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:-translate-y-0.5">
                  Ver todos los ejemplos de currículum
                </Button>
              </div>
              <div className="mt-10 flex items-center gap-3">
                <div className="flex text-green-500">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="fill-green-500" size={20} />
                  ))}
                  <Star className="fill-green-500 opacity-50" size={20} />
                </div>
                <div className="text-xs text-blue-200">
                  <p className="font-semibold text-white text-sm">4.3 de 5</p>
                  <p>basado en más de 50,000 reseñas en Trustpilot</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              El 92% de los clientes nos recomiendan
            </h2>
          </div>

          <div className="flex flex-col xl:flex-row gap-12 items-start">
            <div className="w-full xl:w-1/4 flex flex-col items-center xl:items-start text-center xl:text-left shrink-0">
              <div className="mb-2">
                <span className="text-5xl font-extrabold text-gray-900">4.3</span>
                <span className="text-xl text-gray-500 font-medium">de 5</span>
              </div>
              <div className="flex text-green-500 mb-3 justify-center xl:justify-start">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="fill-green-500" size={28} />
                ))}
                <Star className="fill-green-500 opacity-50" size={28} />
              </div>
              <div className="flex items-center gap-2 justify-center xl:justify-start mb-6">
                <Star className="text-green-500 fill-green-500" size={24} />
                <span className="font-bold text-lg text-gray-900">Trustpilot</span>
              </div>
              <p className="text-sm text-gray-500">basado en 55,564 reseñas</p>
              <div className="mt-8 flex items-center gap-4">
                <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-50 transition">
                  <ChevronLeft size={20} />
                </button>
                <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-gray-50 transition">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="w-full xl:w-3/4 grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "EL MEJOR",
                  text: "Muy dispuestos a ayudar con cualquier incomodidad o duda que pueda impedirte alcanzar tu máximo potencial.",
                  author: "DIMITRIOS • HACE 3 HORAS",
                },
                {
                  title: "RÁPIDO, FÁCIL Y VISTOSO...",
                  text: "¡Este programa hizo que actualizar el currículum fuera rápido, fácil y con aspecto profesional! ¡El precio de prueba es inmejorable!",
                  author: "TIFFANY VANDE HEY • HACE 1 DÍA",
                },
                {
                  title: "FÁCIL DE USAR Y ÚTIL",
                  text: "Una herramienta súper útil y rápida para crear un currículum profesional y creativo. Consejos útiles y sugerencias de IA...",
                  author: "ALEX • HACE 2 DÍAS",
                },
              ].map((review, idx) => (
                <Card
                  key={idx}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full"
                >
                  <div className="flex text-green-500 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="fill-green-500" size={16} />
                    ))}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2 text-sm uppercase tracking-wide">{review.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{review.text}</p>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase">{review.author}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expert Advice Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">¿Necesitas consejo experto?</h2>
          <a href="#" className="hidden sm:inline-flex items-center text-blue-500 hover:text-blue-600 font-medium">
            Leer el blog
            <ArrowRight size={16} className="ml-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="group relative overflow-hidden rounded-2xl bg-pink-100 hover:-translate-y-1 hover:shadow-lg transition-transform h-[320px] md:h-[360px]">
            <div className="p-8 h-full flex flex-col relative z-10">
              <span className="inline-block px-2 py-1 mb-4 text-xs font-semibold tracking-wide text-white bg-blue-500 rounded-md w-fit">
                PROBADO EN CAMPO
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-2">
                Cómo escribir un currículum: Guía de expertos y ejemplos (2025)
              </h3>
            </div>
          </Card>

          <Card className="group relative overflow-hidden rounded-2xl bg-orange-100 hover:-translate-y-1 hover:shadow-lg transition-transform h-[320px] md:h-[360px]">
            <div className="p-8 h-full flex flex-col relative z-10">
              <span className="inline-block px-2 py-1 mb-4 text-xs font-semibold tracking-wide text-white bg-orange-500 rounded-md w-fit">
                APROBADO POR RR.HH.
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-2">
                Cómo escribir una carta de presentación: guía de expertos y ejemplos (2025)
              </h3>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              type: "Video • Carrera",
              title: "La mejor manera de pedir ese ascenso | Masterclass de entrevista",
            },
            {
              type: "Video • Entrevista de trabajo",
              title: "Cómo responder preguntas en entrevistas telefónicas (más ejemplos)",
            },
            {
              type: "Video • Ayuda con el CV",
              title: "¡Aprende a escribir un currículum de estudiante de secundaria (con ejemplos)!",
            },
          ].map((item, idx) => (
            <Card
              key={idx}
              className="group p-6 bg-white rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2 mb-3 text-xs font-medium text-gray-500">
                <Play className="text-red-500" size={14} />
                <span>{item.type}</span>
              </div>
              <h4 className="font-semibold text-gray-900 group-hover:text-blue-500 transition-colors">{item.title}</h4>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto pt-10 px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 sm:text-4xl">Preguntas Frecuentes</h2>

        <div className="space-y-4">
          {[
            {
              q: "¿Cuál es la definición de un currículum?",
              a: "Un currículum es un documento formal que ofrece una visión general de tus cualificaciones profesionales, incluyendo tu experiencia laboral relevante, habilidades, educación y logros notables.",
            },
            {
              q: "¿Cuál es la diferencia entre un CV y un currículum?",
              a: "Un CV (Curriculum Vitae) es típicamente más largo y detallado que un currículum, centrándose en logros académicos, investigación y publicaciones.",
            },
            {
              q: "¿Cómo elijo la plantilla de currículum adecuada?",
              a: "Elige una plantilla que refleje tu industria y nivel de experiencia. Los campos creativos pueden permitir diseños más coloridos.",
            },
          ].map((faq, idx) => (
            <div key={idx} className="border-b border-gray-200 py-6">
              <button className="w-full flex justify-between items-center text-left focus:outline-none group">
                <span className="text-lg font-medium text-gray-900 group-hover:text-blue-500 transition-colors">
                  {faq.q}
                </span>
                <ChevronDown className="text-blue-500 transform transition-transform" size={20} />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-gray-500 space-y-2">
          <p>
            ¿No encuentras lo que buscas? —{" "}
            <a href="#" className="text-blue-500 hover:underline">
              Ver nuestros artículos de soporte
            </a>
          </p>
          <p>
            ¿Necesitas más consejos profesionales? —{" "}
            <a href="#" className="text-blue-500 hover:underline">
              Ver nuestros recursos profesionales
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-white mb-4">Producto</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Plantillas
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Ejemplos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Precios
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Recursos</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Guías
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Empresa</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Acerca de
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contacto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Carreras
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Términos
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2025 CVScore. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Helper component for missing Eye icon
function Eye({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}
