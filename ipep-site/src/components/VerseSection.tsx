// Componente não usado na home nessa versão.
// Pode ser reutilizado em páginas internas (Estudos, Sobre, etc.)
export default function VerseSection() {
  return (
    <section className="py-14 px-6 bg-white">
      <div className="max-w-2xl mx-auto text-center">
        <div className="text-3xl text-[#C8860A] mb-4">❝</div>
        <p className="text-xl font-medium text-[#3D2800] italic leading-relaxed mb-4">
          "O Espírito do Senhor está sobre mim, porque me ungiu para pregar boas novas aos pobres."
        </p>
        <div className="w-10 h-[2px] bg-[#C8860A] mx-auto mb-3 rounded-full" />
        <p className="text-xs font-bold text-[#C8860A] tracking-widest uppercase">Lucas 4:18</p>
      </div>
    </section>
  )
}
