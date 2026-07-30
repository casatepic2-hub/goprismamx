'use client'

import Link from 'next/link'

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <img src="/favicon.png" alt="Prisma" className="w-10 h-10" />
              <span className="text-xl font-bold text-gray-900">Prisma</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Política de Cookies</h1>

        <div className="prose prose-gray max-w-none">
          <p className="text-sm text-gray-500 mb-8">Última actualización: Julio 2026</p>

          <section className="mb-8">
            <p className="text-gray-700 mb-4">
              Este sitio utiliza cookies propias y de terceros para:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Mejorar la experiencia del usuario</li>
              <li>Obtener estadísticas de navegación</li>
              <li>Analizar tráfico</li>
              <li>Medir campañas publicitarias</li>
              <li>Optimizar el funcionamiento del sitio</li>
            </ul>
            <p className="text-gray-700 mb-4">
              El usuario puede configurar su navegador para bloquear o eliminar cookies en
              cualquier momento.
            </p>
            <p className="text-gray-700">
              Al continuar navegando acepta el uso de cookies conforme a esta política.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Documentos Relacionados</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><Link href="/privacidad" className="text-red-600 hover:text-red-700">Aviso de Privacidad</Link></li>
              <li><Link href="/aviso-legal" className="text-red-600 hover:text-red-700">Aviso Legal</Link></li>
              <li><Link href="/terminos" className="text-red-600 hover:text-red-700">Términos y Condiciones</Link></li>
            </ul>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/" className="text-primary-600 hover:text-primary-700 font-medium">
            &larr; Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  )
}
