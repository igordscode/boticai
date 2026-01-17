import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'
import { CheckCircle2, Loader2, Lock, Rocket, Sparkles } from 'lucide-react'

const translations = {
    es: {
        title: 'Hoja de Ruta Tecnológica',
        subtitle: 'Creciendo Juntos',
        cta: 'Únete hoy y asegura tu precio de por vida antes de la Fase 2',
        easterEgg: '¡Como Socio Fundador, puedes influir en las próximas features!',
        phases: [
            {
                status: 'done',
                icon: CheckCircle2,
                phase: 'Fase 1',
                date: 'Actual',
                title: 'Orden & Triaje',
                features: ['WhatsApp Central', 'Triaje Bilingüe ES/PT', 'Estados del Pedido', 'Dashboard Básico']
            },
            {
                status: 'loading',
                icon: Loader2,
                phase: 'Fase 2',
                date: 'Q3 2026',
                title: 'Integración',
                features: ['Conexión con ERP', 'Etiquetas de Envío', 'Notificaciones Push', 'Reportes Avanzados']
            },
            {
                status: 'locked',
                icon: Lock,
                phase: 'Fase 3',
                date: '2027',
                title: 'Automatización Total',
                features: ['Cálculo de Precios IA', 'Stock en Real-time', 'Predicción de Demanda', 'Multi-sucursal']
            }
        ]
    },
    pt: {
        title: 'Roadmap Tecnológico',
        subtitle: 'Crescendo Juntos',
        cta: 'Entre hoje e garanta seu preço vitalício antes da Fase 2',
        easterEgg: 'Como Sócio Fundador, você pode influenciar as próximas features!',
        phases: [
            {
                status: 'done',
                icon: CheckCircle2,
                phase: 'Fase 1',
                date: 'Atual',
                title: 'Ordem & Triagem',
                features: ['WhatsApp Central', 'Triagem Bilíngue ES/PT', 'Estados do Pedido', 'Dashboard Básico']
            },
            {
                status: 'loading',
                icon: Loader2,
                phase: 'Fase 2',
                date: 'Q3 2026',
                title: 'Integração',
                features: ['Conexão com ERP', 'Etiquetas de Envio', 'Notificações Push', 'Relatórios Avançados']
            },
            {
                status: 'locked',
                icon: Lock,
                phase: 'Fase 3',
                date: '2027',
                title: 'Automatização Total',
                features: ['Cálculo de Preços IA', 'Estoque Real-time', 'Predição de Demanda', 'Multi-filial']
            }
        ]
    }
}

export default function Roadmap({ lang }) {
    const t = translations[lang]
    const containerRef = useRef(null)
    const lineRef = useRef(null)
    const cardsRef = useRef([])
    const [showEasterEgg, setShowEasterEgg] = useState(false)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate the progress line
            gsap.fromTo(lineRef.current,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 60%',
                        end: 'center center',
                        scrub: 1
                    }
                }
            )

            // Animate each phase card
            cardsRef.current.forEach((card, i) => {
                if (!card) return

                gsap.fromTo(card,
                    { opacity: 0, y: 50, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: 'back.out(1.2)',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                )
            })

        }, containerRef)

        return () => ctx.revert()
    }, [])

    const getStatusStyles = (status) => {
        switch (status) {
            case 'done':
                return {
                    bg: 'bg-botica-green',
                    border: 'border-botica-green',
                    text: 'text-botica-green',
                    iconBg: 'bg-botica-green',
                    cardBg: 'bg-botica-green/5',
                    animate: false
                }
            case 'loading':
                return {
                    bg: 'bg-yellow-500',
                    border: 'border-yellow-500',
                    text: 'text-yellow-500',
                    iconBg: 'bg-yellow-500',
                    cardBg: 'bg-yellow-500/5',
                    animate: true
                }
            case 'locked':
                return {
                    bg: 'bg-gray-400',
                    border: 'border-gray-300',
                    text: 'text-gray-400',
                    iconBg: 'bg-gray-400',
                    cardBg: 'bg-gray-100',
                    animate: false
                }
            default:
                return {}
        }
    }

    return (
        <section id="roadmap" ref={containerRef} className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-botica-green/10 rounded-full px-4 py-2 mb-4">
                        <Sparkles className="w-4 h-4 text-botica-green" />
                        <span className="text-botica-green text-sm font-medium">{t.subtitle}</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-botica-dark">
                        {t.title}
                    </h2>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Connection Line - Desktop */}
                    <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            ref={lineRef}
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-botica-green via-yellow-400 to-gray-300 rounded-full origin-left"
                            style={{ width: '100%' }}
                        />
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {t.phases.map((phase, index) => {
                            const styles = getStatusStyles(phase.status)
                            return (
                                <div
                                    key={index}
                                    ref={el => cardsRef.current[index] = el}
                                    className="relative"
                                >
                                    {/* Timeline Node - Desktop */}
                                    <div className="hidden lg:flex flex-col items-center mb-8">
                                        <div className={`w-12 h-12 rounded-full ${styles.iconBg} flex items-center justify-center z-10 ${styles.animate ? 'animate-pulse' : ''} shadow-lg`}>
                                            <phase.icon className={`w-6 h-6 text-white ${styles.animate ? 'animate-spin' : ''}`} />
                                        </div>
                                        <div className={`mt-2 px-3 py-1 rounded-full text-sm font-medium ${styles.text} ${styles.cardBg}`}>
                                            {phase.date}
                                        </div>
                                    </div>

                                    {/* Card */}
                                    <div
                                        className={`relative p-6 rounded-2xl border-2 ${styles.border} ${styles.cardBg} h-full transition-all hover:shadow-lg ${phase.status === 'locked' ? 'cursor-pointer' : ''}`}
                                        onMouseEnter={() => phase.status === 'locked' && setShowEasterEgg(true)}
                                        onMouseLeave={() => setShowEasterEgg(false)}
                                    >
                                        {/* Easter egg tooltip */}
                                        {phase.status === 'locked' && showEasterEgg && (
                                            <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-botica-dark text-white text-xs px-4 py-2 rounded-lg shadow-lg whitespace-nowrap z-20">
                                                {t.easterEgg}
                                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-botica-dark rotate-45" />
                                            </div>
                                        )}

                                        {/* Mobile Timeline Header */}
                                        <div className="lg:hidden flex items-center gap-3 mb-4">
                                            <div className={`w-10 h-10 rounded-full ${styles.iconBg} flex items-center justify-center ${styles.animate ? 'animate-pulse' : ''}`}>
                                                <phase.icon className={`w-5 h-5 text-white ${styles.animate ? 'animate-spin' : ''}`} />
                                            </div>
                                            <div>
                                                <span className={`text-sm font-medium ${styles.text}`}>{phase.phase}</span>
                                                <span className="text-gray-400 text-sm ml-2">• {phase.date}</span>
                                            </div>
                                        </div>

                                        {/* Phase Label - Desktop */}
                                        <div className="hidden lg:block">
                                            <span className={`text-sm font-bold ${styles.text}`}>{phase.phase}</span>
                                        </div>

                                        <h3 className="text-xl font-bold text-botica-dark mt-2 mb-4">{phase.title}</h3>

                                        <ul className="space-y-2">
                                            {phase.features.map((feature, fIndex) => (
                                                <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-600">
                                                    <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${phase.status === 'done' ? 'text-botica-green' :
                                                        phase.status === 'loading' ? 'text-yellow-500' : 'text-gray-300'
                                                        }`} />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-16 text-center">
                    <a
                        href="#demo"
                        className="group inline-flex items-center gap-2 bg-gradient-to-r from-botica-green to-emerald-600 hover:from-botica-green hover:to-emerald-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-botica-green/25"
                    >
                        <Rocket className="w-5 h-5 group-hover:animate-bounce" />
                        {t.cta}
                    </a>
                </div>
            </div>
        </section>
    )
}
