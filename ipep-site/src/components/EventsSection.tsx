import Link from 'next/link'

const events = [
  {
    title: 'Culto de',
    titleHighlight: 'Domingo',
    name: 'Culto de Domingo',
    time: 'Todo domingo, 19h00',
    location: 'Presencial',
    bg: 'from-[#1a0a00] to-[#3D2800]',
    emoji: '✝️',
  },
  {
    title: 'Oração',
    titleHighlight: '& Jejum',
    name: 'Oração & Jejum',
    time: 'Toda terça, 06h00',
    location: 'Presencial',
    bg: 'from-[#0a0a1a] to-[#1a1a3d]',
    emoji: '🙏',
  },
  {
    title: '',
    titleHighlight: 'Vigília',
    name: 'Vigília',
    time: 'Todo primeiro sábado do mês, 22h00',
    location: 'Presencial',
    bg: 'from-[#001a0a] to-[#0a3d1a]',
    emoji: '🕯️',
  },
  {
    title: 'Escola',
    titleHighlight: 'Bíblica',
    name: 'Escola Bíblica Dominical',
    time: 'Todo domingo, 09h00',
    location: 'Presencial',
    bg: 'from-[#1a1000] to-[#3d2800]',
    emoji: '📖',
  },
]

export default function EventsSection() {
  return (
    <section className="py-16 px-6 bg-[#F7F3EC]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[3px] text-[#7A6A50]">
            Próximos Eventos
          </p>
          <Link
            href="/agenda"
            className="text-[0.72rem] font-semibold text-[#C8860A] hover:underline uppercase tracking-wide flex items-center gap-1"
          >
            Ver todos os eventos →
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {events.map((ev) => (
            <div key={ev.name} className="group cursor-pointer">
              {/* Photo card with overlay */}
              <div className={`relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br ${ev.bg} mb-3`}>
                {/*
                  Troque pelo <Image> das fotos de cada evento:
                  <Image src={`/images/events/${ev.slug}.jpg`} alt={ev.name} fill className="object-cover opacity-70 group-hover:opacity-80 transition-opacity" />
                */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-5xl opacity-20">
                  {ev.emoji}
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                {/* Title overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xl font-black text-white leading-tight">
                    {ev.title && <span className="block">{ev.title}</span>}
                    <span className="text-[#F0B429]">{ev.titleHighlight}</span>
                  </p>
                </div>
              </div>

              {/* Card info */}
              <div>
                <p className="text-sm font-bold text-[#1C1200] mb-1">{ev.name}</p>
                <p className="text-xs text-[#7A6A50] mb-1">{ev.time}</p>
                <p className="text-xs text-[#7A6A50] flex items-center gap-1">
                  <span>📍</span>{ev.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
