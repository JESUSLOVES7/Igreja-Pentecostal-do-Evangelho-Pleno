import Link from 'next/link'
// import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="relative w-full h-[90vh] min-h-[560px] flex items-center overflow-hidden">

      {/* Background — troque pelo <Image> da foto da igreja com arco-íris */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          // Substitua pela URL da foto real depois de colocar em /public/images/fachada.jpg
          backgroundImage: `url('/images/fachada.jpg')`,
          backgroundColor: '#1C1200', // fallback enquanto não tem foto
        }}
      />

      {/* Gradient overlay — escurece à esquerda para o texto ficar legível */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.08] mb-5 drop-shadow-lg">
            Conhecer a Deus<br />
            <span className="text-[#F0B429]">e fazer Ele</span> conhecido.
          </h1>
          <p className="text-base text-white/85 leading-relaxed mb-8 max-w-sm drop-shadow">
            Uma igreja relevante que forma discípulos e transforma cidades com o amor de Jesus.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link
              href="/ao-vivo"
              className="bg-[#C8860A] hover:bg-[#B8750A] text-white font-bold text-sm px-6 py-3 rounded uppercase tracking-widest transition-colors shadow-lg"
            >
              Assista Online
            </Link>
            <Link
              href="/visita"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1C1200] font-bold text-sm px-6 py-3 rounded uppercase tracking-widest transition-all"
            >
              Plano de Visita
            </Link>
          </div>
        </div>
      </div>

      {/* Saiba mais */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-xs font-semibold uppercase tracking-widest flex flex-col items-center gap-1 cursor-pointer hover:text-white transition-colors">
        <span>Saiba mais</span>
        <span className="animate-bounce">↓</span>
      </div>
    </section>
  )
}
