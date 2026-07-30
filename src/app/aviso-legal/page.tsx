'use client'

import Link from 'next/link'

export default function AvisoLegalPage() {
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Aviso Legal</h1>

        <div className="prose prose-gray max-w-none">
          <p className="text-sm text-gray-500 mb-8">Última actualización: Julio 2026</p>

          <section className="mb-8">
            <p className="text-gray-700 mb-4">
              Bienvenido a Prisma Real Estate.
            </p>
            <p className="text-gray-700 mb-4">
              El presente sitio web tiene como finalidad proporcionar información sobre los servicios
              de intermediación inmobiliaria, promoción, comercialización, arrendamiento y compraventa
              de bienes inmuebles.
            </p>
            <p className="text-gray-700 mb-4">
              Toda la información publicada tiene carácter informativo y podrá modificarse sin previo aviso.
            </p>
            <p className="text-gray-700 mb-4">
              Los precios, disponibilidad, características, medidas, fotografías, planos, renders y demás
              información relativa a los inmuebles están sujetos a actualización por parte de los
              propietarios y/o desarrolladores.
            </p>
            <p className="text-gray-700 mb-4">
              La publicación de un inmueble no constituye una oferta vinculante ni garantiza su
              disponibilidad al momento de la consulta.
            </p>
            <p className="text-gray-700 mb-4">
              Prisma Real Estate actúa como intermediario inmobiliario y la información proporcionada
              respecto de cada inmueble proviene de sus propietarios o representantes autorizados.
            </p>
            <p className="text-gray-700">
              El usuario reconoce que antes de realizar cualquier operación deberá verificar la
              disponibilidad, condiciones jurídicas y documentación correspondiente del inmueble.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Cumplimiento NOM-247</h2>
            <p className="text-gray-700">
              La información aquí publicada tiene fines informativos y está sujeta a verificación
              documental. Las operaciones inmobiliarias se realizan conforme a la legislación aplicable
              y, cuando corresponda, a la NOM-247-SE-2021 y demás disposiciones vigentes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contrato de Adhesión</h2>
            <p className="text-gray-700">
              Los servicios de intermediación inmobiliaria se prestan conforme al Contrato de Adhesión
              registrado ante PROFECO.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Documentos Relacionados</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><Link href="/privacidad" className="text-red-600 hover:text-red-700">Aviso de Privacidad</Link></li>
              <li><Link href="/terminos" className="text-red-600 hover:text-red-700">Términos y Condiciones</Link></li>
              <li><Link href="/cookies" className="text-red-600 hover:text-red-700">Política de Cookies</Link></li>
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
