import Link from 'next/link'

// Substitua pelos IDs reais dos vídeos do YouTube da igreja
const sermons = [
  {
    youtubeId: 'dQw4w9WgXcQ', // troque pelo ID do vídeo
    title: 'Deus ainda faz milagres',
    preacher: 'Pr. Exemplo',
    date: '12 Mai 2024',
  },
  {
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Uma fé que move montanhas',
    preacher: 'Pr. Exemplo',
    date: '05 Mai 2024',
  },
  {
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Propósito que gera impacto',
    preacher: 'Pr. Exemplo',
    date: '28 Abr 2024',
  },
]

export default function SermoesSection() {
  return (
    <section className="py-16 px-6 bg-[#F7F3EC]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[3px] text-[#7A6A50]">
            Mensagens
          </p>
          <Link
            href="https://youtube.com/@suaigreja"
            target="_blank"
            className="text-[0.72rem] font-semibold text-[#C8860A] hover:underline uppercase tracking-wide flex items-center gap-1"
          >
            Ver todas as mensagens →
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sermons.map((s, i) => (
            <Link
              key={i}
              href={`https://youtube.com/watch?v=${s.youtubeId}`}
              target="_blank"
              className="group"
            >
              {/* Thumbnail */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#1C1200] mb-3">
                {/* YouTube thumbnail */}
                <img
                  src={`https://img.youtube.com/vi/${s.youtubeId}/hqdefault.jpg`}
                  alt={s.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <div className="text-[#C8860A] text-xl ml-1">▶</div>
                  </div>
                </div>
              </div>

              {/* Info */}
              <h3 className="text-sm font-bold text-[#1C1200] mb-1 group-hover:text-[#C8860A] transition-colors">
                {s.title}
              </h3>
              <p className="text-xs text-[#7A6A50]">
                {s.preacher} · {s.date}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
