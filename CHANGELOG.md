# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-01-17

### ✨ Adicionado

#### Infraestrutura
- Configuração GSAP com presets de animação (`src/animations/gsapConfig.js`)
- Hooks reutilizáveis para animações scroll (`src/hooks/useScrollAnimation.js`)
- Integração com ScrollTrigger e Lenis para smooth scrolling

#### Componentes Novos
- **LoadingScreen** - Tela de carregamento com partículas convergindo para formar o logo
- **ChaosPain** - Seção de scrollytelling mostrando o "caos" farmacêutico
- **Transformation** - Slider interativo Caos → Ordem com blur dinâmico
- **JourneySteps** - Timeline vertical animada da jornada da receita
- **ChatDemo** - Widget de chat flutuante com respostas mock

#### Componentes Refatorados
- **Hero** - Completamente refatorado com animações GSAP cinematográficas
  - Entrada dramática com timeline
  - Efeito parallax no background
  - Efeito tilt 3D no mockup do dashboard
  - Scroll indicator animado
- **Roadmap** - Atualizado com timeline animada e easter egg

#### Funcionalidades
- Loading screen com progress bar e animação de partículas
- Scrollytelling imersivo com pinned sections
- Slider interativo com transição visual de estados
- Timeline vertical com linha que se desenha no scroll
- Chat demo com sugestões clicáveis e respostas automáticas
- Suporte bilíngue ES/PT em todos os componentes

### 🔧 Dependências Adicionadas
- `gsap` - Biblioteca de animação
- `@gsap/react` - Integração GSAP com React
- `lenis` - Smooth scrolling

---

## [0.1.0] - 2026-01-15

### Adicionado
- Setup inicial do projeto com Vite + React
- TailwindCSS configurado
- Componentes base: Header, Hero, ProblemSolution, HowItWorks, ControlPanel, Roadmap, Security, Footer
- Suporte a idiomas ES/PT
