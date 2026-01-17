import { UserCheck, ShieldCheck, Database, FileCheck } from 'lucide-react'

const translations = {
    es: {
        title: 'Tecnología de Grado Médico',
        subtitle: 'Seguridad y confiabilidad en cada capa del sistema',
        cards: [
            {
                icon: UserCheck,
                title: 'Validación Humana',
                desc: 'Ninguna fórmula sale sin aprobación del farmacéutico'
            },
            {
                icon: ShieldCheck,
                title: 'Encriptación AES-256',
                desc: 'El mismo estándar usado por bancos y hospitales'
            },
            {
                icon: Database,
                title: 'Backups Diarios',
                desc: 'Tus datos siempre seguros con recuperación automática'
            },
            {
                icon: FileCheck,
                title: 'Normativa ANVISA/DINAVISA',
                desc: 'Cumplimiento regulatorio para Brasil y Paraguay'
            }
        ]
    },
    pt: {
        title: 'Tecnologia de Grau Médico',
        subtitle: 'Segurança e confiabilidade em cada camada do sistema',
        cards: [
            {
                icon: UserCheck,
                title: 'Validação Humana',
                desc: 'Nenhuma fórmula sai sem aprovação do farmacêutico'
            },
            {
                icon: ShieldCheck,
                title: 'Criptografia AES-256',
                desc: 'O mesmo padrão usado por bancos e hospitais'
            },
            {
                icon: Database,
                title: 'Backups Diários',
                desc: 'Seus dados sempre seguros com recuperação automática'
            },
            {
                icon: FileCheck,
                title: 'Normativa ANVISA/DINAVISA',
                desc: 'Conformidade regulatória para Brasil e Paraguai'
            }
        ]
    }
}

export default function Security({ lang }) {
    const t = translations[lang]

    return (
        <section id="security" className="py-24 bg-gradient-to-b from-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-botica-green/10 rounded-full px-4 py-2 mb-4">
                        <ShieldCheck className="w-4 h-4 text-botica-green" />
                        <span className="text-botica-green text-sm font-medium">Enterprise Security</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-botica-dark mb-4">
                        {t.title}
                    </h2>
                    <p className="text-lg text-gray-600 max-w-xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {t.cards.map((card, index) => (
                        <div
                            key={index}
                            className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-botica-green/30 transition-all text-center"
                        >
                            {/* Icon */}
                            <div className="w-16 h-16 bg-botica-green/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-botica-green/15 group-hover:scale-110 transition-all">
                                <card.icon className="w-8 h-8 text-botica-green" />
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-bold text-botica-dark mb-2">{card.title}</h3>
                            <p className="text-sm text-gray-500">{card.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60">
                    <div className="flex items-center gap-2 text-gray-400">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="text-sm font-medium">SOC 2 Ready</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="text-sm font-medium">LGPD Compliant</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                        <ShieldCheck className="w-5 h-5" />
                        <span className="text-sm font-medium">ISO 27001</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
