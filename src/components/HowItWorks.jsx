import { Bot, Filter, UserCheck, Truck, ArrowRight } from 'lucide-react'

const translations = {
    es: {
        title: '¿Cómo Funciona?',
        subtitle: 'El ciclo combina la velocidad de la IA con la supervisión experta farmacéutica.',
        steps: [
            {
                icon: Bot,
                title: 'Recepción',
                agent: 'IA',
                desc: 'El bot recibe mensajes 24/7 y extrae información clave'
            },
            {
                icon: Filter,
                title: 'Clasificación & Triaje',
                agent: 'IA',
                desc: 'Categoriza por tipo: cotización, duda, receta, urgencia'
            },
            {
                icon: UserCheck,
                title: 'Validación & Cotización',
                agent: 'HUMANO',
                desc: 'El farmacéutico revisa, valida fórmula y confirma precio',
                highlight: true
            },
            {
                icon: Truck,
                title: 'Confirmación & Logística',
                agent: 'IA',
                desc: 'Confirma pedido, genera ticket y coordina entrega'
            }
        ]
    },
    pt: {
        title: 'Como Funciona?',
        subtitle: 'O ciclo combina a velocidade da IA com a supervisão farmacêutica especializada.',
        steps: [
            {
                icon: Bot,
                title: 'Recepção',
                agent: 'IA',
                desc: 'O bot recebe mensagens 24/7 e extrai informações chave'
            },
            {
                icon: Filter,
                title: 'Classificação & Triagem',
                agent: 'IA',
                desc: 'Categoriza por tipo: orçamento, dúvida, receita, urgência'
            },
            {
                icon: UserCheck,
                title: 'Validação & Orçamento',
                agent: 'HUMANO',
                desc: 'O farmacêutico revisa, valida fórmula e confirma preço',
                highlight: true
            },
            {
                icon: Truck,
                title: 'Confirmação & Logística',
                agent: 'IA',
                desc: 'Confirma pedido, gera ticket e coordena entrega'
            }
        ]
    }
}

export default function HowItWorks({ lang }) {
    const t = translations[lang]

    return (
        <section id="how-it-works" className="py-24 bg-gradient-to-b from-white to-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-botica-dark mb-4">
                        {t.title}
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>

                {/* Steps - Desktop */}
                <div className="hidden lg:flex items-start justify-between relative">
                    {/* Connection Line */}
                    <div className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-botica-green via-botica-green to-botica-green/50" />

                    {t.steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center text-center w-1/4 px-4">
                            {/* Step Number */}
                            <div className={`absolute -top-3 text-xs font-bold px-2 py-0.5 rounded-full ${step.highlight ? 'bg-blue-500 text-white' : 'bg-botica-green/10 text-botica-green'
                                }`}>
                                {step.agent}
                            </div>

                            {/* Icon Container */}
                            <div className={`relative z-10 w-32 h-32 rounded-3xl flex items-center justify-center mb-6 transition-all ${step.highlight
                                    ? 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-xl shadow-blue-500/25'
                                    : 'bg-gradient-to-br from-botica-green to-emerald-600 shadow-lg shadow-botica-green/25'
                                }`}>
                                <step.icon className="w-12 h-12 text-white" />
                                {step.highlight && (
                                    <div className="absolute -inset-1 rounded-3xl border-2 border-blue-400/50 animate-pulse" />
                                )}
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-botica-dark mb-2">{step.title}</h3>
                            <p className="text-sm text-gray-600">{step.desc}</p>

                            {/* Arrow (except last) */}
                            {index < t.steps.length - 1 && (
                                <ArrowRight className="absolute right-0 top-16 transform translate-x-1/2 w-6 h-6 text-botica-green/50 hidden xl:block" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Steps - Mobile */}
                <div className="lg:hidden space-y-6">
                    {t.steps.map((step, index) => (
                        <div
                            key={index}
                            className={`relative flex gap-4 p-6 rounded-2xl ${step.highlight
                                    ? 'bg-blue-50 border-2 border-blue-200'
                                    : 'bg-white border border-gray-100 shadow-sm'
                                }`}
                        >
                            {/* Step Number */}
                            <div className="absolute -top-3 left-6">
                                <span className={`text-xs font-bold px-3 py-1 rounded-full ${step.highlight ? 'bg-blue-500 text-white' : 'bg-botica-green text-white'
                                    }`}>
                                    {step.agent}
                                </span>
                            </div>

                            {/* Icon */}
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${step.highlight
                                    ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                                    : 'bg-gradient-to-br from-botica-green to-emerald-600'
                                }`}>
                                <step.icon className="w-8 h-8 text-white" />
                            </div>

                            {/* Content */}
                            <div className="pt-2">
                                <h3 className="text-lg font-bold text-botica-dark mb-1">{step.title}</h3>
                                <p className="text-sm text-gray-600">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
