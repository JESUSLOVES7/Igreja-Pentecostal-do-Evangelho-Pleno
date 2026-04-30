export default function WhatsAppFab() {
  // Troque pelo número da igreja no formato: 5511999999999
  const phone   = '5500000000000'
  const message = 'Olá! Gostaria de saber mais sobre a IPEP 😊'
  const url     = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform"
      title="Fale conosco no WhatsApp"
    >
      💬
    </a>
  )
}
