# 🧪 Botica Guaraní - Landing Page

> **Copiloto Digital para Farmacias Magistrales** - Uma experiência web imersiva com animações cinematográficas e scrollytelling interativo.

![Version](https://img.shields.io/badge/version-1.0.0-green)
![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-7-purple)
![GSAP](https://img.shields.io/badge/GSAP-3-orange)

## ✨ Features

### Experiência Imersiva
- 🎬 **Loading Screen Animada** - Partículas convergindo para formar o logo
- 🎥 **Hero Cinematográfico** - Parallax, tilt 3D e entrada dramática
- 📜 **Scrollytelling ChaosPain** - Narrativa visual do "caos" farmacêutico
- 🎚️ **Slider Transformação** - Transição interativa Caos → Ordem
- 📍 **Timeline JourneySteps** - Jornada da receita animada
- 💬 **Chat Demo** - Widget interativo com respostas mock

### Técnicas
- Suporte bilíngue (ES/PT)
- Animações GSAP com ScrollTrigger
- Smooth scrolling com Lenis
- Design responsivo
- Performance otimizada

## 🚀 Como Rodar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📁 Estrutura

```
src/
├── animations/
│   └── gsapConfig.js       # Configuração GSAP + presets
├── hooks/
│   └── useScrollAnimation.js # Hooks de animação reutilizáveis
├── components/
│   ├── LoadingScreen.jsx   # Tela de loading
│   ├── Hero.jsx            # Hero cinematográfico
│   ├── ChaosPain.jsx       # Scrollytelling do caos
│   ├── Transformation.jsx  # Slider interativo
│   ├── JourneySteps.jsx    # Timeline da receita
│   ├── ControlPanel.jsx    # Preview do dashboard
│   ├── Roadmap.jsx         # Roadmap animado
│   ├── Security.jsx        # Seção de segurança
│   ├── ChatDemo.jsx        # Chat flutuante
│   ├── Header.jsx          # Header com nav
│   └── Footer.jsx          # Footer
└── App.jsx                 # Componente principal
```

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** TailwindCSS
- **Animações:** GSAP + ScrollTrigger
- **Smooth Scroll:** Lenis
- **Icons:** Lucide React

## 📝 Changelog

Ver [CHANGELOG.md](./CHANGELOG.md) para histórico de versões.

## 📄 Licença

Propriedade de Botica Guaraní © 2026
