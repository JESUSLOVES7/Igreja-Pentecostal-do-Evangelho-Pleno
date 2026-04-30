# 🚀 Como rodar o site da IPEP

## Pré-requisitos
- Node.js 18+ instalado: https://nodejs.org

## Passo a passo

```bash
# 1. Abra esta pasta no VS Code
# 2. Abra o terminal integrado (Ctrl + `)

# 3. Instale as dependências
npm install

# 4. Rode o servidor de desenvolvimento
npm run dev

# 5. Abra no navegador
# http://localhost:3000
```

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx         ← Layout geral (Header + Footer)
│   ├── page.tsx           ← Home Page
│   ├── globals.css        ← Estilos globais + variáveis de cor
│   ├── agenda/page.tsx    ← Página da Agenda
│   ├── estudos/page.tsx   ← Página de Estudos
│   └── ministerios/page.tsx ← Página de Ministérios
│
└── components/
    ├── Header.tsx          ← Header estilo Pastor Vlad
    ├── Footer.tsx          ← Rodapé
    ├── WhatsAppFab.tsx     ← Botão flutuante WhatsApp
    ├── HeroSection.tsx     ← Seção principal (banner)
    ├── EventsSection.tsx   ← Próximos eventos
    ├── StudiesCTA.tsx      ← Chamada para Estudos
    ├── AboutSection.tsx    ← Sobre nós
    ├── MinistriesSection.tsx ← Ministérios
    └── VerseSection.tsx    ← Versículo da semana
```

## Cores da Igreja (já configuradas)
- Dourado principal: `#C8860A`
- Dourado claro:     `#F0B429`
- Fundo creme:       `#FFFDF5`
- Texto escuro:      `#1C1200`

## Próximos passos
- [ ] Substituir o emoji ⛪ pela foto real da fachada
- [ ] Adicionar o número do WhatsApp em `WhatsAppFab.tsx`
- [ ] Preencher a página de Estudos com conteúdo bíblico
- [ ] Preencher a página de Agenda com eventos reais
- [ ] Preencher a página de Ministérios
- [ ] Adicionar o logo oficial da IPEP
