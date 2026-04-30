import Link from 'next/link'

const ministries = [
  { icon: '🎵', name: 'Louvor'      },
  { icon: '🙌', name: 'Intercessão' },
  { icon: '🔥', name: 'Jovens'      },
  { icon: '😊', name: 'Kids'        },
  { icon: '💑', name: 'Casais'      },
  { icon: '📹', name: 'Multimídia'  },
  { icon: '🤝', name: 'Ação Social' },
  { icon: '📖', name: 'Ensino'      },
]

export default function MinistriesSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT — text */}
        <div>
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[3px] text-[#C8860A] mb-4">
            Ministérios
          </p>
          <h2 className="text-4xl font-black text-[#1C1200] leading-[1.1] mb-8">
            Lugares para servir, crescer e fazer parte.
          </h2>
          <Link
            href="/ministerios"
            className="inline-block border border-[#C8860A] text-[#C8860A] hover:bg-[#C8860A] hover:text-white font-bold text-xs px-6 py-3 rounded uppercase tracking-widest transition-all"
          >
            Conheça Todos
          </Link>
        </div>

        {/* RIGHT — icon grid */}
        <div className="grid grid-cols-4 gap-y-8 gap-x-4">
          {ministries.map((m) => (
            <Link
              key={m.name}
              href="/ministerios"
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full border border-[#E8D5A0] flex items-center justify-center text-2xl group-hover:border-[#C8860A] group-hover:bg-[#FFF3CC] transition-all">
                {m.icon}
              </div>
              <p className="text-[0.65rem] font-bold text-[#7A6A50] uppercase tracking-wide text-center">
                {m.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
