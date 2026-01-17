import { useEffect, useRef } from 'react'
import { MessageCircle, CheckCircle, ChevronDown } from 'lucide-react'
import { gsap } from '../animations/gsapConfig'

const translations = {
    es: {
        headline: 'Tu Copiloto Digital para Farmacias Magistrales.',
        subheadline: 'Centralizamos tu WhatsApp, la IA hace el triaje y tú validas la fórmula. Seguridad clínica con velocidad digital.',
        cta: 'Quiero ser Socio Fundador',
        ctaSecondary: 'Ver Demo',
        badge: 'Compatible con WhatsApp Business'
    },
    pt: {
        headline: 'Seu Copiloto Digital para Farmácias de Manipulação.',
        subheadline: 'Centralizamos seu WhatsApp, a IA faz a triagem e você valida a fórmula. Segurança clínica com velocidade digital.',
        cta: 'Quero ser Sócio Fundador',
        ctaSecondary: 'Ver Demo',
        badge: 'Compatível com WhatsApp Business'
    }
}

export default function Hero({ lang, isLoading }) {
    const t = translations[lang]

    // Refs for animated elements
    const heroRef = useRef(null)
    const badgeRef = useRef(null)
    const headlineRef = useRef(null)
    const subheadlineRef = useRef(null)
    const ctaContainerRef = useRef(null)
    const mockupRef = useRef(null)
    const whatsappFloatRef = useRef(null)
    const scrollIndicatorRef = useRef(null)

    useEffect(() => {
        // Don't animate while loading
        if (isLoading) return

        const ctx = gsap.context(() => {
            // Main timeline for hero entrance
            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                delay: 0.2
            })

            // Badge slides in from top
            tl.fromTo(badgeRef.current,
                { opacity: 0, y: -30 },
                { opacity: 1, y: 0, duration: 0.6 }
            )

                // Headline appears with split effect
                .fromTo(headlineRef.current,
                    { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' },
                    { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.8 },
                    '-=0.3'
                )

                // Subheadline fades in
                .fromTo(subheadlineRef.current,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.6 },
                    '-=0.4'
                )

                // CTA buttons appear
                .fromTo(ctaContainerRef.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.6 },
                    '-=0.3'
                )

                // Dashboard mockup enters from right with rotation
                .fromTo(mockupRef.current,
                    { opacity: 0, x: 100, rotationY: 15, scale: 0.9 },
                    { opacity: 1, x: 0, rotationY: 0, scale: 1, duration: 1, ease: 'power2.out' },
                    '-=0.8'
                )

                // WhatsApp floating card pops in
                .fromTo(whatsappFloatRef.current,
                    { opacity: 0, scale: 0.8, rotate: -15 },
                    { opacity: 1, scale: 1, rotate: -6, duration: 0.5, ease: 'back.out(1.7)' },
                    '-=0.4'
                )

                // Scroll indicator bounces in
                .fromTo(scrollIndicatorRef.current,
                    { opacity: 0, y: -20 },
                    { opacity: 1, y: 0, duration: 0.4 },
                    '-=0.2'
                )

            // Continuous animation for scroll indicator
            gsap.to(scrollIndicatorRef.current, {
                y: 10,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut'
            })

            // Parallax effect on background elements
            const blobs = heroRef.current.querySelectorAll('.parallax-blob')
            blobs.forEach((blob, i) => {
                gsap.to(blob, {
                    y: (i + 1) * -50,
                    scrollTrigger: {
                        trigger: heroRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 1
                    }
                })
            })

        }, heroRef)

        return () => ctx.revert()
    }, [isLoading])

    // Handle mouse move for subtle mockup tilt
    const handleMouseMove = (e) => {
        if (!mockupRef.current) return
        const rect = mockupRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) / 20
        const y = (e.clientY - rect.top - rect.height / 2) / 20

        gsap.to(mockupRef.current, {
            rotationY: x,
            rotationX: -y,
            duration: 0.5,
            ease: 'power2.out'
        })
    }

    const handleMouseLeave = () => {
        if (!mockupRef.current) return
        gsap.to(mockupRef.current, {
            rotationY: 0,
            rotationX: 0,
            duration: 0.5,
            ease: 'power2.out'
        })
    }

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-br from-botica-dark via-botica-dark to-slate-900"
        >
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="parallax-blob absolute -top-40 -right-40 w-80 h-80 bg-botica-green/20 rounded-full blur-3xl" />
                <div className="parallax-blob absolute -bottom-40 -left-40 w-80 h-80 bg-botica-green/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-botica-green/5 to-transparent rounded-full" />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Text */}
                    <div className="text-center lg:text-left">
                        {/* Badge */}
                        <div
                            ref={badgeRef}
                            className="inline-flex items-center gap-2 bg-botica-green/10 border border-botica-green/30 rounded-full px-4 py-2 mb-8 opacity-0"
                        >
                            <MessageCircle className="w-4 h-4 text-botica-green" />
                            <span className="text-botica-green text-sm font-medium">{t.badge}</span>
                        </div>

                        {/* Headline */}
                        <h1
                            ref={headlineRef}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 opacity-0"
                        >
                            {t.headline}
                        </h1>

                        {/* Subheadline */}
                        <p
                            ref={subheadlineRef}
                            className="text-lg sm:text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 opacity-0"
                        >
                            {t.subheadline}
                        </p>

                        {/* CTA Buttons */}
                        <div
                            ref={ctaContainerRef}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0"
                        >
                            <a
                                href="#demo"
                                className="group inline-flex items-center justify-center gap-2 bg-botica-green hover:bg-botica-green/90 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-botica-green/25"
                            >
                                {t.cta}
                                <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </a>
                            <a
                                href="#how-it-works"
                                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all border border-white/20"
                            >
                                {t.ctaSecondary}
                            </a>
                        </div>
                    </div>

                    {/* Right Column - Mockup */}
                    <div
                        className="relative perspective-1000"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <div
                            ref={mockupRef}
                            className="relative z-10 opacity-0 transform-gpu"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {/* Dashboard Mockup */}
                            <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-4 hover:border-botica-green/30 transition-colors duration-500">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 bg-slate-700/50 rounded-lg p-3 hover:bg-slate-700/70 transition-colors cursor-pointer">
                                        <div className="w-10 h-10 bg-botica-green/20 rounded-full flex items-center justify-center">
                                            <MessageCircle className="w-5 h-5 text-botica-green" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="h-3 bg-white/20 rounded w-24 mb-2" />
                                            <div className="h-2 bg-white/10 rounded w-40" />
                                        </div>
                                        <div className="px-2 py-1 bg-botica-green/20 rounded text-xs text-botica-green animate-pulse">Nuevo</div>
                                    </div>
                                    <div className="flex items-center gap-3 bg-slate-700/50 rounded-lg p-3 hover:bg-slate-700/70 transition-colors cursor-pointer">
                                        <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                                            <MessageCircle className="w-5 h-5 text-yellow-500" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="h-3 bg-white/20 rounded w-32 mb-2" />
                                            <div className="h-2 bg-white/10 rounded w-36" />
                                        </div>
                                        <div className="px-2 py-1 bg-yellow-500/20 rounded text-xs text-yellow-500">Triaje</div>
                                    </div>
                                    <div className="flex items-center gap-3 bg-slate-700/50 rounded-lg p-3 border border-botica-green/30 hover:bg-slate-700/70 transition-colors cursor-pointer">
                                        <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                                            <MessageCircle className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="h-3 bg-white/20 rounded w-28 mb-2" />
                                            <div className="h-2 bg-white/10 rounded w-44" />
                                        </div>
                                        <div className="px-2 py-1 bg-blue-500/20 rounded text-xs text-blue-500">Validar</div>
                                    </div>
                                </div>
                            </div>

                            {/* WhatsApp Floating */}
                            <div
                                ref={whatsappFloatRef}
                                className="absolute -left-8 bottom-8 bg-slate-800/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl p-3 opacity-0 hover:scale-105 transition-transform cursor-pointer"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                        <MessageCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="text-white text-sm font-medium">WhatsApp</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="bg-green-500/10 rounded-lg p-2 text-xs text-gray-300 max-w-[180px]">
                                        Hola! Necesito una crema...
                                    </div>
                                    <div className="bg-white/10 rounded-lg p-2 text-xs text-gray-300 ml-auto max-w-[160px]">
                                        ¡Bienvenido! 🏥 Por favor...
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                ref={scrollIndicatorRef}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 cursor-pointer group"
                onClick={() => {
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }}
            >
                <div className="flex flex-col items-center gap-2 text-white/50 group-hover:text-botica-green transition-colors">
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <ChevronDown className="w-5 h-5" />
                </div>
            </div>
        </section>
    )
}
