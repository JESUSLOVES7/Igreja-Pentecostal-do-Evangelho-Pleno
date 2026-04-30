import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E8D5A0] pt-14 pb-6 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-7 h-8 flex items-end">
                <div className="absolute top-0 w-7 h-7 border-[2px] border-[#C8860A] rounded-t-full border-b-0" />
                <div className="w-7 h-[2px] bg-[#C8860A] rounded-full" />
              </div>
              <div className="leading-tight">
                <div className="text-[0.55rem] font-black text-[#1C1200] tracking-wide uppercase">Igreja Pentecostal</div>
                <div className="text-[0.55rem] font-black text-[#C8860A] tracking-wide uppercase">do Evangelho Pleno</div>
              </div>
            </div>
            <p className="text-xs text-[#7A6A50] leading-relaxed mb-4">
              Conhecer a Deus e fazer Ele conhecido.
            </p>
            <p className="text-xs text-[#7A6A50]">Rua Exemplo, 123</p>
            <p className="text-xs text-[#7A6A50]">Sua Cidade – UF</p>
            <p className="text-xs text-[#7A6A50] mb-4">(00) 0000-0000</p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: '📷', label: 'Instagram', href: '#' },
                { icon: '📘', label: 'Facebook',  href: '#' },
                { icon: '▶',  label: 'YouTube',   href: '#' },
              ].map(s => (
                <Link key={s.label} href={s.href} title={s.label}
                  className="text-sm text-[#7A6A50] hover:text-[#C8860A] transition-colors">
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Navegação */}
          <div>
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[2px] text-[#1C1200] mb-4">Navegação</p>
            {[
              ['Sobre nós',    '/sobre'],
              ['Ministérios', '/ministerios'],
              ['Eventos',     '/agenda'],
              ['Recursos',    '/estudos'],
              ['Contato',     '/contato'],
            ].map(([l, h]) => (
              <Link key={l} href={h} className="block text-xs text-[#7A6A50] mb-2.5 hover:text-[#C8860A] transition-colors">{l}</Link>
            ))}
          </div>

          {/* Recursos */}
          <div>
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[2px] text-[#1C1200] mb-4">Recursos</p>
            {[
              ['Mensagens',         '/estudos'],
              ['Devocionais',       '/estudos'],
              ['Planos de leitura', '/estudos'],
              ['Estudos bíblicos',  '/estudos'],
            ].map(([l, h]) => (
              <Link key={l} href={h} className="block text-xs text-[#7A6A50] mb-2.5 hover:text-[#C8860A] transition-colors">{l}</Link>
            ))}
          </div>

          {/* Contribua */}
          <div>
            <p className="text-[0.62rem] font-extrabold uppercase tracking-[2px] text-[#1C1200] mb-4">Contribua</p>
            {[
              ['Dízimos e ofertas', '/dizimos'],
              ['Projetos',          '/dizimos'],
              ['Transparência',     '/sobre'],
            ].map(([l, h]) => (
              <Link key={l} href={h} className="block text-xs text-[#7A6A50] mb-2.5 hover:text-[#C8860A] transition-colors">{l}</Link>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E8D5A0] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[0.6rem] text-[#7A6A50]">
            © 2026 Igreja Pentecostal do Evangelho Pleno. Todos os direitos reservados.
          </p>
          <p className="text-[0.6rem] text-[#7A6A50]">
            Desenvolvido com ♥ para a glória de Deus.
          </p>
        </div>
      </div>
    </footer>
  )
}
