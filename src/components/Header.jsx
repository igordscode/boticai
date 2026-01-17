import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const translations = {
    es: {
        features: 'Funcionalidades',
        roadmap: 'Roadmap',
        security: 'Seguridad',
        cta: 'Agendar Demo'
    },
    pt: {
        features: 'Funcionalidades',
        roadmap: 'Roadmap',
        security: 'Segurança',
        cta: 'Agendar Demo'
    }
}

export default function Header({ lang, setLang }) {
    const [isOpen, setIsOpen] = useState(false)
    const t = translations[lang]

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-botica-dark/95 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <span className="text-2xl font-bold text-white">
                            Bot<span className="text-botica-green">IcA</span>
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#features" className="text-gray-300 hover:text-white transition-colors">
                            {t.features}
                        </a>
                        <a href="#roadmap" className="text-gray-300 hover:text-white transition-colors">
                            {t.roadmap}
                        </a>
                        <a href="#security" className="text-gray-300 hover:text-white transition-colors">
                            {t.security}
                        </a>
                    </nav>

                    {/* Right side */}
                    <div className="hidden md:flex items-center space-x-4">
                        {/* Language Switcher */}
                        <div className="flex items-center bg-white/10 rounded-full p-1">
                            <button
                                onClick={() => setLang('es')}
                                className={`px-3 py-1 text-sm rounded-full transition-all ${lang === 'es' ? 'bg-botica-green text-white' : 'text-gray-300 hover:text-white'
                                    }`}
                            >
                                ES
                            </button>
                            <button
                                onClick={() => setLang('pt')}
                                className={`px-3 py-1 text-sm rounded-full transition-all ${lang === 'pt' ? 'bg-botica-green text-white' : 'text-gray-300 hover:text-white'
                                    }`}
                            >
                                PT
                            </button>
                        </div>

                        {/* CTA Button */}
                        <a
                            href="#demo"
                            className="bg-botica-green hover:bg-botica-green/90 text-white px-6 py-2 rounded-full font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-botica-green/25"
                        >
                            {t.cta}
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-gray-300 hover:text-white"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden py-4 border-t border-white/10">
                        <nav className="flex flex-col space-y-4">
                            <a href="#features" className="text-gray-300 hover:text-white transition-colors">
                                {t.features}
                            </a>
                            <a href="#roadmap" className="text-gray-300 hover:text-white transition-colors">
                                {t.roadmap}
                            </a>
                            <a href="#security" className="text-gray-300 hover:text-white transition-colors">
                                {t.security}
                            </a>
                            <div className="flex items-center space-x-2 pt-2">
                                <button
                                    onClick={() => setLang('es')}
                                    className={`px-3 py-1 text-sm rounded-full ${lang === 'es' ? 'bg-botica-green text-white' : 'text-gray-300'
                                        }`}
                                >
                                    ES
                                </button>
                                <button
                                    onClick={() => setLang('pt')}
                                    className={`px-3 py-1 text-sm rounded-full ${lang === 'pt' ? 'bg-botica-green text-white' : 'text-gray-300'
                                        }`}
                                >
                                    PT
                                </button>
                            </div>
                            <a
                                href="#demo"
                                className="bg-botica-green text-white px-6 py-2 rounded-full font-medium text-center"
                            >
                                {t.cta}
                            </a>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    )
}
