import { MessageCircle, Mail, MapPin, ArrowUp } from 'lucide-react'

const translations = {
    es: {
        description: 'Tu copiloto digital para farmacias magistrales en la frontera Brasil-Paraguay.',
        links: {
            title: 'Enlaces',
            items: ['Funcionalidades', 'Roadmap', 'Seguridad', 'Contacto']
        },
        contact: {
            title: 'Contacto',
            whatsapp: 'WhatsApp Directo',
            email: 'hola@botica.ai',
            location: 'Ciudad del Este, Paraguay'
        },
        copyright: '© 2026 BotIcA. Todos los derechos reservados.',
        backToTop: 'Volver arriba'
    },
    pt: {
        description: 'Seu copiloto digital para farmácias de manipulação na fronteira Brasil-Paraguai.',
        links: {
            title: 'Links',
            items: ['Funcionalidades', 'Roadmap', 'Segurança', 'Contato']
        },
        contact: {
            title: 'Contato',
            whatsapp: 'WhatsApp Direto',
            email: 'ola@botica.ai',
            location: 'Ciudad del Este, Paraguai'
        },
        copyright: '© 2026 BotIcA. Todos os direitos reservados.',
        backToTop: 'Voltar ao topo'
    }
}

export default function Footer({ lang }) {
    const t = translations[lang]

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="bg-botica-dark pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="mb-4">
                            <span className="text-2xl font-bold text-white">
                                Bot<span className="text-botica-green">IcA</span>
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            {t.description}
                        </p>
                        {/* WhatsApp CTA */}
                        <a
                            href="https://wa.me/595981123456"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:scale-105"
                        >
                            <MessageCircle className="w-4 h-4" />
                            {t.contact.whatsapp}
                        </a>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t.links.title}</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#features" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    {t.links.items[0]}
                                </a>
                            </li>
                            <li>
                                <a href="#roadmap" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    {t.links.items[1]}
                                </a>
                            </li>
                            <li>
                                <a href="#security" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    {t.links.items[2]}
                                </a>
                            </li>
                            <li>
                                <a href="#demo" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    {t.links.items[3]}
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t.contact.title}</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <Mail className="w-4 h-4 text-botica-green" />
                                {t.contact.email}
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <MapPin className="w-4 h-4 text-botica-green" />
                                {t.contact.location}
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        {t.copyright}
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm group"
                    >
                        {t.backToTop}
                        <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    )
}
