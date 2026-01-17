import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../animations/gsapConfig'
import {
    MessageCircleWarning,
    FileX,
    Clock,
    Flame,
    AlertTriangle,
    Phone,
    X
} from 'lucide-react'

const translations = {
    es: {
        intro: 'Imagine un día típico...',
        scene1: 'Son las 9am. Tu WhatsApp ya tiene 47 mensajes sin leer.',
        scene2: '¿Dónde está la receta del Sr. García? Alguien la vio...',
        scene3: 'El cliente llama por tercera vez. "¿Ya está mi presupuesto?"',
        scene4: 'Mientras tanto, más mensajes llegan. Y llegan. Y llegan...',
        finale: 'Pero no tiene que ser así.',
        chaos: {
            messages: '+47',
            calls: '3 llamadas perdidas',
            waiting: '2h esperando',
            lost: 'Receta perdida'
        }
    },
    pt: {
        intro: 'Imagine um dia típico...',
        scene1: 'São 9h. Seu WhatsApp já tem 47 mensagens não lidas.',
        scene2: 'Cadê a receita do Sr. Garcia? Alguém viu...',
        scene3: 'O cliente liga pela terceira vez. "Já está meu orçamento?"',
        scene4: 'Enquanto isso, mais mensagens chegam. E chegam. E chegam...',
        finale: 'Mas não precisa ser assim.',
        chaos: {
            messages: '+47',
            calls: '3 chamadas perdidas',
            waiting: '2h esperando',
            lost: 'Receita perdida'
        }
    }
}

export default function ChaosPain({ lang }) {
    const t = translations[lang]
    const containerRef = useRef(null)
    const stickyRef = useRef(null)
    const scene1Ref = useRef(null)
    const scene2Ref = useRef(null)
    const scene3Ref = useRef(null)
    const scene4Ref = useRef(null)
    const finaleRef = useRef(null)
    const messagesRef = useRef([])
    const papersRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Create the pinned scrollytelling timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top top',
                    end: '+=300%',
                    pin: stickyRef.current,
                    scrub: 1,
                    anticipatePin: 1
                }
            })

            // Scene 1: Messages flooding in
            tl.fromTo(scene1Ref.current,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1 }
            )

            // Animate message icons falling
            messagesRef.current.forEach((msg, i) => {
                if (!msg) return
                tl.fromTo(msg,
                    { opacity: 0, y: -100, x: (i - 2) * 60, rotation: Math.random() * 30 - 15 },
                    { opacity: 1, y: 50 + i * 20, duration: 0.5, ease: 'bounce.out' },
                    '<+=0.1'
                )
            })

            tl.to(scene1Ref.current, { opacity: 0, duration: 0.5 }, '+=0.5')

            // Scene 2: Papers flying (lost prescriptions)
            tl.fromTo(scene2Ref.current,
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 1 }
            )

            papersRef.current.forEach((paper, i) => {
                if (!paper) return
                const direction = i % 2 === 0 ? -1 : 1
                tl.fromTo(paper,
                    { opacity: 0, x: direction * 200, rotation: direction * 45 },
                    { opacity: 0.7, x: direction * 50, rotation: direction * 15, duration: 0.8 },
                    '<+=0.2'
                )
                tl.to(paper, { opacity: 0, x: direction * 300, rotation: direction * 90, duration: 0.5 }, '+=0.3')
            })

            tl.to(scene2Ref.current, { opacity: 0, duration: 0.5 }, '+=0.3')

            // Scene 3: Clock accelerating (client waiting)
            tl.fromTo(scene3Ref.current,
                { opacity: 0, scale: 1.2 },
                { opacity: 1, scale: 1, duration: 0.8 }
            )

            // Phone shaking animation
            tl.to('.phone-shake', {
                x: 5,
                duration: 0.05,
                repeat: 20,
                yoyo: true,
                ease: 'none'
            }, '<+=0.3')

            tl.to(scene3Ref.current, { opacity: 0, duration: 0.5 }, '+=0.8')

            // Scene 4: Everything on fire (chaos peak)
            tl.fromTo(scene4Ref.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.5 }
            )

            // Red glow pulsing
            tl.to('.chaos-glow', {
                boxShadow: '0 0 100px 50px rgba(239, 68, 68, 0.3)',
                duration: 0.5,
                repeat: 3,
                yoyo: true
            }, '<')

            tl.to(scene4Ref.current, { opacity: 0, duration: 0.5 }, '+=0.5')

            // Finale: Transition to hope
            tl.fromTo(finaleRef.current,
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' }
            )

            tl.to('.finale-text', {
                color: '#00C896',
                duration: 0.5
            }, '-=0.5')

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative bg-gradient-to-b from-slate-900 to-botica-dark"
            style={{ height: '400vh' }}
        >
            {/* Sticky container */}
            <div
                ref={stickyRef}
                className="h-screen w-full flex items-center justify-center overflow-hidden"
            >
                {/* Background overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-900" />

                {/* Scene 1: Messages */}
                <div
                    ref={scene1Ref}
                    className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
                >
                    <p className="text-gray-400 text-lg mb-8">{t.intro}</p>
                    <h2 className="text-2xl md:text-4xl font-bold text-white text-center max-w-2xl px-4 mb-12">
                        {t.scene1}
                    </h2>

                    {/* Falling messages */}
                    <div className="relative w-full h-40">
                        {[...Array(5)].map((_, i) => (
                            <div
                                key={i}
                                ref={el => messagesRef.current[i] = el}
                                className="absolute left-1/2 top-0"
                            >
                                <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2">
                                    <MessageCircleWarning className="w-5 h-5 text-green-500" />
                                    <span className="text-green-400 text-sm font-bold">{t.chaos.messages}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scene 2: Lost prescriptions */}
                <div
                    ref={scene2Ref}
                    className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
                >
                    <h2 className="text-2xl md:text-4xl font-bold text-white text-center max-w-2xl px-4 mb-8">
                        {t.scene2}
                    </h2>

                    {/* Flying papers */}
                    <div className="relative w-full h-60 flex items-center justify-center">
                        {[...Array(4)].map((_, i) => (
                            <div
                                key={i}
                                ref={el => papersRef.current[i] = el}
                                className="absolute"
                            >
                                <div className="bg-white/10 border border-white/20 rounded-lg p-4 w-32 h-40 flex flex-col items-center justify-center">
                                    <FileX className="w-10 h-10 text-red-400 mb-2" />
                                    <span className="text-red-400 text-xs text-center">{t.chaos.lost}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scene 3: Client waiting */}
                <div
                    ref={scene3Ref}
                    className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
                >
                    <h2 className="text-2xl md:text-4xl font-bold text-white text-center max-w-2xl px-4 mb-8">
                        {t.scene3}
                    </h2>

                    <div className="flex items-center gap-8">
                        {/* Phone ringing */}
                        <div className="phone-shake bg-red-500/20 border border-red-500/50 rounded-2xl p-6">
                            <Phone className="w-12 h-12 text-red-500" />
                        </div>

                        {/* Clock */}
                        <div className="flex flex-col items-center">
                            <Clock className="w-16 h-16 text-yellow-500 mb-2" />
                            <span className="text-yellow-400 font-bold">{t.chaos.waiting}</span>
                        </div>

                        {/* Missed calls */}
                        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                            <div className="flex items-center gap-2 text-red-400">
                                <X className="w-5 h-5" />
                                <span className="text-sm">{t.chaos.calls}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scene 4: Chaos peak */}
                <div
                    ref={scene4Ref}
                    className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
                >
                    <div className="chaos-glow relative">
                        <div className="absolute inset-0 bg-red-500/10 rounded-full blur-3xl" />
                        <div className="relative z-10 flex flex-col items-center">
                            <Flame className="w-20 h-20 text-red-500 mb-6 animate-pulse" />
                            <h2 className="text-2xl md:text-4xl font-bold text-white text-center max-w-2xl px-4">
                                {t.scene4}
                            </h2>

                            <div className="flex items-center gap-4 mt-8">
                                <AlertTriangle className="w-8 h-8 text-red-500 animate-bounce" />
                                <AlertTriangle className="w-8 h-8 text-orange-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
                                <AlertTriangle className="w-8 h-8 text-yellow-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Finale: Hope */}
                <div
                    ref={finaleRef}
                    className="absolute inset-0 flex items-center justify-center opacity-0 bg-gradient-to-b from-transparent via-white/5 to-transparent"
                >
                    <h2 className="finale-text text-3xl md:text-5xl font-bold text-white text-center">
                        {t.finale}
                    </h2>
                </div>
            </div>
        </section>
    )
}
