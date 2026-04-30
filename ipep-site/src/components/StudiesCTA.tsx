import Link from 'next/link'

export default function StudiesCTA() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-[#C8860A] to-[#F0B429] rounded-3xl p-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl shadow-amber-200">
          <div className="flex-1">
            <p className="text-[0.6rem] font-extrabold uppercase tracking-[3px] text-white/70 mb-2">
              📖 Estude a Palavra
            </p>
            <h2 className="text-3xl font-black text-white leading-tight mb-3">
              Aprofunde sua Fé com<br />Nossos Estudos Bíblicos
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Dons do Espírito, Oração, Fé, Guerra Espiritual e muito mais.
              Conteúdo gratuito com texto completo e PDF para baixar.
            </p>
          </div>
          <Link
            href="/estudos"
            className="bg-white text-[#C8860A] font-extrabold text-sm px-8 py-4 rounded-full shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all whitespace-nowrap"
          >
            📖 Acessar Estudos →
          </Link>
        </div>
      </div>
    </section>
  )
}
