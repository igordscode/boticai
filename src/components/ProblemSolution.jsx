import {
    MessageCircleWarning,
    FileX,
    Clock,
    Inbox,
    Filter,
    Smile,
    AlertTriangle,
    CheckCircle2
} from 'lucide-react'

const translations = {
    es: {
        title: 'Problema vs Solución',
        chaos: {
            title: 'El Caos Actual',
            items: [
                { icon: MessageCircleWarning, text: 'WhatsApp Caótico', desc: 'Mensajes perdidos entre chats' },
                { icon: FileX, text: 'Pérdida de Recetas', desc: 'Fotos que nunca se encuentran' },
                { icon: Clock, text: 'Demora en Presupuestos', desc: 'Clientes esperando horas' }
            ]
        },
        order: {
            title: 'El Orden con BotIcA',
            items: [
                { icon: Inbox, text: 'Bandeja Unificada', desc: 'Todo en un solo lugar' },
                { icon: Filter, text: 'Triaje Automático', desc: 'IA clasifica por prioridad' },
                { icon: Smile, text: 'Cliente Feliz', desc: 'Respuestas en minutos' }
            ]
        }
    },
    pt: {
        title: 'Problema vs Solução',
        chaos: {
            title: 'O Caos Atual',
            items: [
                { icon: MessageCircleWarning, text: 'WhatsApp Caótico', desc: 'Mensagens perdidas entre chats' },
                { icon: FileX, text: 'Perda de Receitas', desc: 'Fotos que nunca se encontram' },
                { icon: Clock, text: 'Demora nos Orçamentos', desc: 'Clientes esperando horas' }
            ]
        },
        order: {
            title: 'A Ordem com BotIcA',
            items: [
                { icon: Inbox, text: 'Bandeja Unificada', desc: 'Tudo em um só lugar' },
                { icon: Filter, text: 'Triagem Automática', desc: 'IA classifica por prioridade' },
                { icon: Smile, text: 'Cliente Feliz', desc: 'Respostas em minutos' }
            ]
        }
    }
}

export default function ProblemSolution({ lang }) {
    const t = translations[lang]

    return (
        <section id="features" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-botica-dark mb-4">
                        {t.title}
                    </h2>
                    <div className="w-24 h-1 bg-botica-green mx-auto rounded-full" />
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                    {/* Chaos Side */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-3xl" />
                        <div className="relative p-8 lg:p-10">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center">
                                    <AlertTriangle className="w-6 h-6 text-red-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-botica-dark">{t.chaos.title}</h3>
                            </div>

                            <div className="space-y-6">
                                {t.chaos.items.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-red-100 hover:shadow-md transition-shadow"
                                    >
                                        <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <item.icon className="w-6 h-6 text-red-500" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-botica-dark mb-1">{item.text}</h4>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Side */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-botica-green/5 to-emerald-500/5 rounded-3xl" />
                        <div className="relative p-8 lg:p-10">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-botica-green/10 rounded-2xl flex items-center justify-center">
                                    <CheckCircle2 className="w-6 h-6 text-botica-green" />
                                </div>
                                <h3 className="text-2xl font-bold text-botica-dark">{t.order.title}</h3>
                            </div>

                            <div className="space-y-6">
                                {t.order.items.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-botica-green/20 hover:shadow-md hover:border-botica-green/40 transition-all"
                                    >
                                        <div className="w-12 h-12 bg-botica-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <item.icon className="w-6 h-6 text-botica-green" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-botica-dark mb-1">{item.text}</h4>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
