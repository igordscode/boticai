import { Inbox, MousePointerClick, History, Sparkles } from 'lucide-react'

const translations = {
    es: {
        title: 'Tu Centro de Comando',
        subtitle: 'Todo lo que necesitas en un solo panel intuitivo',
        cards: [
            {
                icon: Inbox,
                title: 'Bandeja Unificada',
                desc: 'Todos los chats de WhatsApp en un solo lugar, organizados por estado y prioridad.'
            },
            {
                icon: MousePointerClick,
                title: 'Intervención en un Clic',
                desc: 'Human Takeover inmediato. Toma el control de cualquier conversación cuando lo necesites.'
            },
            {
                icon: History,
                title: 'Historial Clínico',
                desc: 'Búsqueda inteligente de pacientes. Encuentra cualquier receta o conversación anterior.'
            }
        ]
    },
    pt: {
        title: 'Seu Centro de Comando',
        subtitle: 'Tudo que você precisa em um único painel intuitivo',
        cards: [
            {
                icon: Inbox,
                title: 'Bandeja Unificada',
                desc: 'Todos os chats do WhatsApp em um só lugar, organizados por estado e prioridade.'
            },
            {
                icon: MousePointerClick,
                title: 'Intervenção em um Clique',
                desc: 'Human Takeover imediato. Assuma o controle de qualquer conversa quando precisar.'
            },
            {
                icon: History,
                title: 'Histórico Clínico',
                desc: 'Busca inteligente de pacientes. Encontre qualquer receita ou conversa anterior.'
            }
        ]
    }
}

export default function ControlPanel({ lang }) {
    const t = translations[lang]

    return (
        <section className="py-24 bg-botica-dark relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-botica-green/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <Sparkles className="w-5 h-5 text-botica-green" />
                        <span className="text-botica-green font-medium">Dashboard</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        {t.title}
                    </h2>
                    <p className="text-lg text-gray-400 max-w-xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {t.cards.map((card, index) => (
                        <div
                            key={index}
                            className="group relative bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-botica-green/50 transition-all hover:transform hover:-translate-y-1"
                        >
                            {/* Glow on hover */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-botica-green/0 to-botica-green/0 group-hover:from-botica-green/5 group-hover:to-transparent transition-all" />

                            <div className="relative">
                                {/* Icon */}
                                <div className="w-14 h-14 bg-botica-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-botica-green/20 transition-colors">
                                    <card.icon className="w-7 h-7 text-botica-green" />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Dashboard Preview */}
                <div className="mt-16 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-botica-dark via-transparent to-transparent z-10 pointer-events-none" />
                    <div className="bg-slate-800/80 backdrop-blur-xl rounded-t-2xl border border-white/10 border-b-0 p-4 max-w-4xl mx-auto">
                        {/* Window Controls */}
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <span className="ml-4 text-xs text-gray-500">dashboard.botica.ai</span>
                        </div>

                        {/* Mock Dashboard */}
                        <div className="grid grid-cols-4 gap-3">
                            {/* Sidebar */}
                            <div className="bg-slate-700/50 rounded-lg p-3 space-y-2">
                                <div className="h-8 bg-botica-green/20 rounded flex items-center px-2 gap-2">
                                    <Inbox className="w-4 h-4 text-botica-green" />
                                    <div className="h-2 bg-botica-green/40 rounded flex-1" />
                                </div>
                                <div className="h-6 bg-white/5 rounded" />
                                <div className="h-6 bg-white/5 rounded" />
                                <div className="h-6 bg-white/5 rounded" />
                            </div>

                            {/* Main Content */}
                            <div className="col-span-3 bg-slate-700/30 rounded-lg p-3 space-y-2">
                                <div className="flex gap-2 mb-3">
                                    <div className="h-6 bg-botica-green/20 rounded px-2 text-xs text-botica-green flex items-center">Nuevos (3)</div>
                                    <div className="h-6 bg-white/10 rounded px-2 text-xs text-gray-400 flex items-center">En Triaje (5)</div>
                                    <div className="h-6 bg-white/10 rounded px-2 text-xs text-gray-400 flex items-center">Validar (2)</div>
                                </div>
                                <div className="h-10 bg-white/5 rounded" />
                                <div className="h-10 bg-white/5 rounded" />
                                <div className="h-10 bg-botica-green/10 border border-botica-green/30 rounded" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
