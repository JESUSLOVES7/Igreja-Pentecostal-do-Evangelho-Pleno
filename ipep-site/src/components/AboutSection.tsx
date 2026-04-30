import Link from 'next/link'
// import Image from 'next/image'

export default function AboutSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT — text */}
        <div>
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[3px] text-[#C8860A] mb-4">
            Sobre Nós
          </p>
          <h2 className="text-4xl font-black text-[#1C1200] leading-[1.1] mb-6">
            Somos uma família que ama a Deus, ama pessoas e serve nossa cidade.
          </h2>
          <p className="text-sm text-[#7A6A50] leading-relaxed mb-8">
            A Igreja Pentecostal do Evangelho Pleno existe para levar o Evangelho de Jesus a todos,
            formar discípulos e enviar pessoas para transformar o mundo.
          </p>
          <Link
            href="/sobre"
            className="inline-block border border-[#C8860A] text-[#C8860A] hover:bg-[#C8860A] hover:text-white font-bold text-xs px-6 py-3 rounded uppercase tracking-widest transition-all"
          >
            Conheça Mais
          </Link>
        </div>

        {/* RIGHT — photo */}
        <div className="relative w-full h-80 lg:h-[420px] rounded-xl overflow-hidden bg-[#1C1200]">
          {/*
            Troque pelo <Image> da foto do culto (congregação/louvor):
            <Image src="/images/culto.jpg" alt="Culto IPEP" fill className="object-cover" />
          */}
          <div className="w-full h-full bg-gradient-to-br from-[#3D2800] to-[#1C1200] flex items-center justify-center">
            <span className="text-6xl opacity-30">🎶</span>
          </div>
        </div>
      </div>
    </section>
  )
}
