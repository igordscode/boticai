import { useRef, useState, useEffect } from 'react'
import { gsap } from '../animations/gsapConfig'
import {
    MessageCircleWarning,
    Inbox,
    FileX,
    FileCheck,
    Clock,
    Zap,
    Frown,
    Smile,
    AlertTriangle,
    CheckCircle
} from 'lucide-react'

const translations = {
    es: {
        title: 'La Transformación',
        subtitle: 'Arrastra para ver el cambio',
        chaos: 'CAOS',
        order: 'ORDEN',
        items: {
            chaos: [
                { icon: MessageCircleWarning, text: 'WhatsApp Caótico', desc: 'Mensajes perdidos' },
                { icon: FileX, text: 'Recetas Perdidas', desc: 'Sin organización' },
                { icon: Clock, text: 'Horas de Espera', desc: 'Clientes frustrados' },
                { icon: Frown, text: 'Estrés Constante', desc: 'Equipo agotado' }
            ],
            order: [
                { icon: Inbox, text: 'Bandeja Unificada', desc: 'Todo organizado' },
                { icon: FileCheck, text: 'Recetas Rastreadas', desc: 'Nunca se pierden' },
                { icon: Zap, text: 'Respuestas Rápidas', desc: 'En minutos' },
                { icon: Smile, text: 'Equipo Feliz', desc: 'Trabajo eficiente' }
            ]
        }
    },
    pt: {
        title: 'A Transformação',
        subtitle: 'Arraste para ver a mudança',
        chaos: 'CAOS',
        order: 'ORDEM',
        items: {
            chaos: [
                { icon: MessageCircleWarning, text: 'WhatsApp Caótico', desc: 'Mensagens perdidas' },
                { icon: FileX, text: 'Receitas Perdidas', desc: 'Sem organização' },
                { icon: Clock, text: 'Horas de Espera', desc: 'Clientes frustrados' },
                { icon: Frown, text: 'Estresse Constante', desc: 'Equipe esgotada' }
            ],
            order: [
                { icon: Inbox, text: 'Bandeja Unificada', desc: 'Tudo organizado' },
                { icon: FileCheck, text: 'Receitas Rastreadas', desc: 'Nunca se perdem' },
                { icon: Zap, text: 'Respostas Rápidas', desc: 'Em minutos' },
                { icon: Smile, text: 'Equipe Feliz', desc: 'Trabalho eficiente' }
            ]
        }
    }
}

export default function Transformation({ lang }) {
    const t = translations[lang]
    const containerRef = useRef(null)
    const sliderRef = useRef(null)
    const chaosRef = useRef(null)
    const orderRef = useRef(null)
    const [sliderValue, setSliderValue] = useState(50)
    const [isDragging, setIsDragging] = useState(false)

    // Animate based on slider value
    useEffect(() => {
        if (!chaosRef.current || !orderRef.current) return

        const chaosOpacity = Math.max(0, 1 - (sliderValue / 50))
        const orderOpacity = Math.max(0, (sliderValue - 50) / 50)

        gsap.to(chaosRef.current, {
            opacity: 0.3 + chaosOpacity * 0.7,
            scale: 0.95 + chaosOpacity * 0.05,
            filter: `blur(${(1 - chaosOpacity) * 2}px)`,
            duration: 0.3
        })

        gsap.to(orderRef.current, {
            opacity: 0.3 + orderOpacity * 0.7,
            scale: 0.95 + orderOpacity * 0.05,
            filter: `blur(${(1 - orderOpacity) * 2}px)`,
            duration: 0.3
        })

        // Update background color
        const bgElement = containerRef.current?.querySelector('.transform-bg')
        if (bgElement) {
            const redIntensity = Math.max(0, (50 - sliderValue) / 50 * 0.1)
            const greenIntensity = Math.max(0, (sliderValue - 50) / 50 * 0.1)
            bgElement.style.background = `linear-gradient(135deg, 
                rgba(239, 68, 68, ${redIntensity}) 0%, 
                rgba(15, 23, 42, 1) 50%, 
                rgba(0, 200, 150, ${greenIntensity}) 100%)`
        }
    }, [sliderValue])

    const handleSliderChange = (e) => {
        setSliderValue(Number(e.target.value))
    }

    return (
        <section
            ref={containerRef}
            className="relative py-32 overflow-hidden"
        >
            {/* Animated background */}
            <div className="transform-bg absolute inset-0 transition-all duration-500 bg-slate-900" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        {t.title}
                    </h2>
                    <p className="text-gray-400">{t.subtitle}</p>
                </div>

                {/* Comparison Grid */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-16 mb-12">
                    {/* Chaos Side */}
                    <div
                        ref={chaosRef}
                        className="relative transition-all duration-300"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent rounded-3xl" />
                        <div className="relative p-8">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center">
                                    <AlertTriangle className="w-6 h-6 text-red-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-red-400">{t.chaos}</h3>
                            </div>

                            <div className="space-y-4">
                                {t.items.chaos.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-4 p-4 bg-red-500/5 border border-red-500/20 rounded-xl"
                                    >
                                        <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                                            <item.icon className="w-5 h-5 text-red-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-white">{item.text}</h4>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Side */}
                    <div
                        ref={orderRef}
                        className="relative transition-all duration-300"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-botica-green/10 to-transparent rounded-3xl" />
                        <div className="relative p-8">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-botica-green/20 rounded-2xl flex items-center justify-center">
                                    <CheckCircle className="w-6 h-6 text-botica-green" />
                                </div>
                                <h3 className="text-2xl font-bold text-botica-green">{t.order}</h3>
                            </div>

                            <div className="space-y-4">
                                {t.items.order.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-4 p-4 bg-botica-green/5 border border-botica-green/20 rounded-xl"
                                    >
                                        <div className="w-10 h-10 bg-botica-green/20 rounded-lg flex items-center justify-center">
                                            <item.icon className="w-5 h-5 text-botica-green" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-white">{item.text}</h4>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Slider */}
                <div className="max-w-xl mx-auto">
                    <div className="relative">
                        {/* Labels */}
                        <div className="flex justify-between mb-4">
                            <span className={`font-bold transition-all ${sliderValue < 50 ? 'text-red-400 scale-110' : 'text-gray-500'}`}>
                                {t.chaos}
                            </span>
                            <span className={`font-bold transition-all ${sliderValue > 50 ? 'text-botica-green scale-110' : 'text-gray-500'}`}>
                                {t.order}
                            </span>
                        </div>

                        {/* Custom Slider Track */}
                        <div className="relative h-3 bg-gradient-to-r from-red-500/30 via-gray-600 to-botica-green/30 rounded-full overflow-hidden">
                            {/* Fill based on value */}
                            <div
                                className="absolute inset-y-0 left-0 transition-all duration-100"
                                style={{
                                    width: `${sliderValue}%`,
                                    background: sliderValue > 50
                                        ? 'linear-gradient(to right, rgba(239,68,68,0.5), rgba(0,200,150,0.8))'
                                        : 'linear-gradient(to right, rgba(239,68,68,0.8), rgba(239,68,68,0.3))'
                                }}
                            />
                        </div>

                        {/* Actual Range Input */}
                        <input
                            ref={sliderRef}
                            type="range"
                            min="0"
                            max="100"
                            value={sliderValue}
                            onChange={handleSliderChange}
                            onMouseDown={() => setIsDragging(true)}
                            onMouseUp={() => setIsDragging(false)}
                            onTouchStart={() => setIsDragging(true)}
                            onTouchEnd={() => setIsDragging(false)}
                            className="absolute inset-0 w-full h-3 opacity-0 cursor-pointer"
                            style={{ marginTop: '-6px' }}
                        />

                        {/* Custom Thumb */}
                        <div
                            className={`absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg border-4 transition-all cursor-grab pointer-events-none ${isDragging ? 'scale-125 cursor-grabbing' : 'hover:scale-110'}`}
                            style={{
                                left: `calc(${sliderValue}% - 16px)`,
                                marginTop: '-2px',
                                borderColor: sliderValue > 50 ? '#00C896' : sliderValue < 50 ? '#EF4444' : '#9CA3AF'
                            }}
                        >
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div
                                    className="w-2 h-2 rounded-full"
                                    style={{
                                        backgroundColor: sliderValue > 50 ? '#00C896' : sliderValue < 50 ? '#EF4444' : '#9CA3AF'
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Instruction */}
                    <p className="text-center text-gray-500 text-sm mt-6">
                        ← {t.subtitle} →
                    </p>
                </div>
            </div>
        </section>
    )
}
