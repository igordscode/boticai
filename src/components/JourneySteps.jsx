import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'
import {
    MessageCircle,
    Bot,
    Filter,
    UserCheck,
    Send,
    Package,
    Star
} from 'lucide-react'

const translations = {
    es: {
        title: 'La Jornada de una Receita',
        subtitle: 'Acompaña el viaje desde el mensaje hasta la entrega',
        steps: [
            {
                icon: MessageCircle,
                agent: 'CLIENTE',
                title: 'Envía la Receta',
                desc: 'El cliente manda una foto de la receta por WhatsApp',
                time: '09:00',
                color: 'green'
            },
            {
                icon: Bot,
                agent: 'IA',
                title: 'Recepción 24/7',
                desc: 'El bot recibe, saluda y extrae información clave automáticamente',
                time: '09:00',
                color: 'emerald'
            },
            {
                icon: Filter,
                agent: 'IA',
                title: 'Triaje Inteligente',
                desc: 'Clasifica: cotización, duda, urgencia. Prioriza automáticamente',
                time: '09:01',
                color: 'emerald'
            },
            {
                icon: UserCheck,
                agent: 'HUMANO',
                title: 'Validación Farmacéutica',
                desc: 'El farmacéutico revisa la fórmula, valida y confirma el precio',
                time: '09:15',
                color: 'blue',
                highlight: true
            },
            {
                icon: Send,
                agent: 'IA',
                title: 'Respuesta Automática',
                desc: 'Envía presupuesto detallado al cliente por WhatsApp',
                time: '09:16',
                color: 'emerald'
            },
            {
                icon: Package,
                agent: 'SISTEMA',
                title: 'Confirmación & Logística',
                desc: 'Genera ticket, coordina producción y programa entrega',
                time: '09:20',
                color: 'purple'
            },
            {
                icon: Star,
                agent: 'CLIENTE',
                title: 'Cliente Feliz',
                desc: '¡Recibe su pedido y deja 5 estrellas!',
                time: '10:30',
                color: 'yellow'
            }
        ]
    },
    pt: {
        title: 'A Jornada de uma Receita',
        subtitle: 'Acompanhe a viagem da mensagem até a entrega',
        steps: [
            {
                icon: MessageCircle,
                agent: 'CLIENTE',
                title: 'Envia a Receita',
                desc: 'O cliente manda uma foto da receita pelo WhatsApp',
                time: '09:00',
                color: 'green'
            },
            {
                icon: Bot,
                agent: 'IA',
                title: 'Recepção 24/7',
                desc: 'O bot recebe, cumprimenta e extrai informações chave automaticamente',
                time: '09:00',
                color: 'emerald'
            },
            {
                icon: Filter,
                agent: 'IA',
                title: 'Triagem Inteligente',
                desc: 'Classifica: orçamento, dúvida, urgência. Prioriza automaticamente',
                time: '09:01',
                color: 'emerald'
            },
            {
                icon: UserCheck,
                agent: 'HUMANO',
                title: 'Validação Farmacêutica',
                desc: 'O farmacêutico revisa a fórmula, valida e confirma o preço',
                time: '09:15',
                color: 'blue',
                highlight: true
            },
            {
                icon: Send,
                agent: 'IA',
                title: 'Resposta Automática',
                desc: 'Envia orçamento detalhado ao cliente pelo WhatsApp',
                time: '09:16',
                color: 'emerald'
            },
            {
                icon: Package,
                agent: 'SISTEMA',
                title: 'Confirmação & Logística',
                desc: 'Gera ticket, coordena produção e programa entrega',
                time: '09:20',
                color: 'purple'
            },
            {
                icon: Star,
                agent: 'CLIENTE',
                title: 'Cliente Feliz',
                desc: 'Recebe o pedido e deixa 5 estrelas!',
                time: '10:30',
                color: 'yellow'
            }
        ]
    }
}

const colorClasses = {
    green: {
        bg: 'bg-green-500/20',
        border: 'border-green-500/30',
        text: 'text-green-400',
        icon: 'text-green-500',
        line: 'bg-green-500'
    },
    emerald: {
        bg: 'bg-emerald-500/20',
        border: 'border-emerald-500/30',
        text: 'text-emerald-400',
        icon: 'text-emerald-500',
        line: 'bg-emerald-500'
    },
    blue: {
        bg: 'bg-blue-500/20',
        border: 'border-blue-500/30',
        text: 'text-blue-400',
        icon: 'text-blue-500',
        line: 'bg-blue-500'
    },
    purple: {
        bg: 'bg-purple-500/20',
        border: 'border-purple-500/30',
        text: 'text-purple-400',
        icon: 'text-purple-500',
        line: 'bg-purple-500'
    },
    yellow: {
        bg: 'bg-yellow-500/20',
        border: 'border-yellow-500/30',
        text: 'text-yellow-400',
        icon: 'text-yellow-500',
        line: 'bg-yellow-500'
    }
}

export default function JourneySteps({ lang }) {
    const t = translations[lang]
    const containerRef = useRef(null)
    const lineRef = useRef(null)
    const stepsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate the connecting line drawing
            gsap.fromTo(lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 60%',
                        end: 'bottom 40%',
                        scrub: 1
                    }
                }
            )

            // Animate each step
            stepsRef.current.forEach((step, i) => {
                if (!step) return

                const isLeft = i % 2 === 0

                gsap.fromTo(step,
                    {
                        opacity: 0,
                        x: isLeft ? -50 : 50,
                        scale: 0.9
                    },
                    {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        duration: 0.6,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: step,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                )

                // Pulse the icon when in view
                const icon = step.querySelector('.step-icon')
                if (icon) {
                    gsap.to(icon, {
                        scale: 1.1,
                        duration: 0.5,
                        repeat: 1,
                        yoyo: true,
                        ease: 'power1.inOut',
                        scrollTrigger: {
                            trigger: step,
                            start: 'top 70%',
                            toggleActions: 'play none none none'
                        }
                    })
                }
            })

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden"
        >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-20">
                    <h2 className="text-3xl sm:text-4xl font-bold text-botica-dark mb-4">
                        {t.title}
                    </h2>
                    <p className="text-lg text-gray-600">{t.subtitle}</p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Center line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2">
                        <div className="absolute inset-0 bg-gray-200 rounded-full" />
                        <div
                            ref={lineRef}
                            className="absolute inset-0 bg-gradient-to-b from-green-500 via-emerald-500 to-yellow-500 rounded-full origin-top"
                        />
                    </div>

                    {/* Steps */}
                    <div className="relative space-y-12">
                        {t.steps.map((step, i) => {
                            const colors = colorClasses[step.color]
                            const isLeft = i % 2 === 0

                            return (
                                <div
                                    key={i}
                                    ref={el => stepsRef.current[i] = el}
                                    className={`relative flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                                >
                                    {/* Content */}
                                    <div className={`w-5/12 ${isLeft ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                                        <div
                                            className={`inline-block p-6 rounded-2xl border ${colors.border} ${colors.bg} ${step.highlight ? 'ring-2 ring-blue-400/50 ring-offset-2 ring-offset-white' : ''}`}
                                        >
                                            {/* Agent badge */}
                                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold mb-3 ${colors.bg} ${colors.text}`}>
                                                {step.agent}
                                            </span>

                                            <h3 className="text-lg font-bold text-botica-dark mb-2">
                                                {step.title}
                                            </h3>
                                            <p className="text-sm text-gray-600 mb-3">
                                                {step.desc}
                                            </p>
                                            <span className="text-xs text-gray-400 font-mono">
                                                {step.time}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Center icon */}
                                    <div className="absolute left-1/2 -translate-x-1/2 z-10">
                                        <div
                                            className={`step-icon w-14 h-14 rounded-full ${colors.bg} border-4 border-white shadow-lg flex items-center justify-center ${step.highlight ? 'animate-pulse' : ''}`}
                                        >
                                            <step.icon className={`w-6 h-6 ${colors.icon}`} />
                                        </div>
                                    </div>

                                    {/* Empty space for alternating layout */}
                                    <div className="w-5/12" />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
