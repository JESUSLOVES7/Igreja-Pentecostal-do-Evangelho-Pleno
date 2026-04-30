import Link from 'next/link'

export default function CTABanner() {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Background — foto da fachada com baixa opacidade */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url('/images/fachada.jpg')`, backgroundColor: '#F7F3EC' }}
      />
      {/* Overlay suave */}
      <div className="absolute inset-0 bg-[#FFF8E7]/80" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-black text-[#1C1200] leading-tight mb-4">
          Faça parte<br />dessa história.
        </h2>
        <p className="text-sm text-[#7A6A50] leading-relaxed mb-8">
          Juntos, podemos ir mais longe e alcançar mais vidas.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            href="/visita"
            className="bg-[#C8860A] hover:bg-[#B8750A] text-white font-bold text-sm px-7 py-3.5 rounded uppercase tracking-widest transition-colors shadow-lg"
          >
            Plano de Visita
          </Link>
          <Link
            href="/dizimos"
            className="bg-transparent border-2 border-[#C8860A] text-[#C8860A] hover:bg-[#C8860A] hover:text-white font-bold text-sm px-7 py-3.5 rounded uppercase tracking-widest transition-all"
          >
            Contribua
          </Link>
        </div>
      </div>
    </section>
  )
}
