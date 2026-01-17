import { useState, useRef, useEffect } from 'react'
import { gsap } from '../animations/gsapConfig'
import { MessageCircle, X, Send, Bot, User } from 'lucide-react'

const translations = {
    es: {
        placeholder: 'Escribe un mensaje...',
        title: 'Chat Demo',
        subtitle: 'Prueba la experiencia',
        greeting: '¡Hola! 👋 Soy el asistente virtual de Botica Guaraní. ¿En qué puedo ayudarte?',
        suggestions: [
            'Quiero cotizar una receta',
            '¿Cuál es el horario de atención?',
            '¿Hacen envíos a domicilio?',
            '¿Tienen whey protein?'
        ],
        responses: {
            'Quiero cotizar una receta': '¡Perfecto! 📋 Para cotizar tu receta, solo necesito que me envíes una foto clara del documento. ¿Puedes enviarla ahora?',
            '¿Cuál es el horario de atención?': '🕐 Nuestro horario de atención es:\n• Lunes a Viernes: 8:00 - 20:00\n• Sábados: 8:00 - 14:00\n\n¡Pero yo estoy disponible 24/7 para recibir tu consulta!',
            '¿Hacen envíos a domicilio?': '🚚 ¡Sí! Hacemos envíos a todo el país.\n• Asunción: Entrega en 2-4 horas\n• Interior: 24-48 horas\n\n¿Te gustaría cotizar un pedido?',
            '¿Tienen whey protein?': '💪 ¡Sí! Tenemos varias marcas de whey protein:\n• Optimum Nutrition\n• Dymatize\n• MuscleTech\n\n¿Cuál te interesa? Te paso el precio actualizado.'
        },
        typing: 'Escribiendo...',
        tryIt: '¡Prueba el chat!'
    },
    pt: {
        placeholder: 'Digite uma mensagem...',
        title: 'Chat Demo',
        subtitle: 'Experimente a experiência',
        greeting: 'Olá! 👋 Sou o assistente virtual da Botica Guaraní. Como posso ajudar?',
        suggestions: [
            'Quero cotar uma receita',
            'Qual é o horário de atendimento?',
            'Vocês fazem entregas em domicílio?',
            'Vocês têm whey protein?'
        ],
        responses: {
            'Quero cotar uma receita': 'Perfeito! 📋 Para cotar sua receita, só preciso que me envie uma foto clara do documento. Pode enviar agora?',
            'Qual é o horário de atendimento?': '🕐 Nosso horário de atendimento é:\n• Segunda a Sexta: 8:00 - 20:00\n• Sábados: 8:00 - 14:00\n\nMas eu estou disponível 24/7 para receber sua consulta!',
            'Vocês fazem entregas em domicílio?': '🚚 Sim! Fazemos entregas em todo o país.\n• Assunção: Entrega em 2-4 horas\n• Interior: 24-48 horas\n\nGostaria de cotar um pedido?',
            'Vocês têm whey protein?': '💪 Sim! Temos várias marcas de whey protein:\n• Optimum Nutrition\n• Dymatize\n• MuscleTech\n\nQual te interessa? Te passo o preço atualizado.'
        },
        typing: 'Digitando...',
        tryIt: 'Experimente o chat!'
    }
}

export default function ChatDemo({ lang }) {
    const t = translations[lang]
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState([])
    const [isTyping, setIsTyping] = useState(false)
    const [inputValue, setInputValue] = useState('')
    const chatRef = useRef(null)
    const messagesEndRef = useRef(null)
    const buttonRef = useRef(null)

    // Initialize chat with greeting
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([{
                type: 'bot',
                text: t.greeting,
                timestamp: new Date()
            }])
        }
    }, [isOpen, t.greeting])

    // Scroll to bottom when new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    // Animate button
    useEffect(() => {
        if (!buttonRef.current) return

        const pulseAnimation = gsap.to(buttonRef.current, {
            scale: 1.1,
            duration: 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        })

        return () => pulseAnimation.kill()
    }, [])

    // Animate chat opening
    useEffect(() => {
        if (!chatRef.current) return

        if (isOpen) {
            gsap.fromTo(chatRef.current,
                { opacity: 0, scale: 0.8, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'back.out(1.7)' }
            )
        }
    }, [isOpen])

    const handleSend = (text) => {
        const userMessage = text || inputValue.trim()
        if (!userMessage) return

        // Add user message
        setMessages(prev => [...prev, {
            type: 'user',
            text: userMessage,
            timestamp: new Date()
        }])

        setInputValue('')
        setIsTyping(true)

        // Simulate bot response
        setTimeout(() => {
            setIsTyping(false)
            const response = t.responses[userMessage] ||
                '¡Gracias por tu mensaje! Un farmacéutico se pondrá en contacto contigo pronto. 🏥'

            setMessages(prev => [...prev, {
                type: 'bot',
                text: response,
                timestamp: new Date()
            }])
        }, 1500)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend()
        }
    }

    return (
        <>
            {/* Floating Button */}
            <button
                ref={buttonRef}
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all ${isOpen
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-botica-green hover:bg-botica-green/90'
                    }`}
            >
                {isOpen ? (
                    <X className="w-6 h-6 text-white" />
                ) : (
                    <MessageCircle className="w-7 h-7 text-white" />
                )}
            </button>

            {/* Try it label */}
            {!isOpen && (
                <div className="fixed bottom-8 right-24 z-50 bg-botica-dark text-white text-sm px-4 py-2 rounded-lg shadow-lg animate-bounce">
                    {t.tryIt}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-botica-dark rotate-45" />
                </div>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div
                    ref={chatRef}
                    className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-botica-green to-emerald-600 p-4 text-white">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold">{t.title}</h3>
                                <p className="text-xs text-white/80">{t.subtitle}</p>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`flex items-start gap-2 max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.type === 'user'
                                            ? 'bg-botica-green/20'
                                            : 'bg-gray-200'
                                        }`}>
                                        {msg.type === 'user' ? (
                                            <User className="w-4 h-4 text-botica-green" />
                                        ) : (
                                            <Bot className="w-4 h-4 text-gray-600" />
                                        )}
                                    </div>
                                    <div className={`p-3 rounded-2xl text-sm whitespace-pre-line ${msg.type === 'user'
                                            ? 'bg-botica-green text-white rounded-tr-none'
                                            : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Typing indicator */}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-2xl rounded-tl-none p-3 shadow-sm">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                    </div>
                                    <span className="text-xs text-gray-400">{t.typing}</span>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggestions */}
                    {messages.length === 1 && (
                        <div className="px-4 py-3 border-t border-gray-100 bg-white">
                            <div className="flex flex-wrap gap-2">
                                {t.suggestions.map((suggestion, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSend(suggestion)}
                                        className="text-xs bg-botica-green/10 text-botica-green px-3 py-1.5 rounded-full hover:bg-botica-green/20 transition-colors"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Input */}
                    <div className="p-4 border-t border-gray-200 bg-white">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder={t.placeholder}
                                className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-botica-green/50"
                            />
                            <button
                                onClick={() => handleSend()}
                                className="w-10 h-10 bg-botica-green rounded-full flex items-center justify-center text-white hover:bg-botica-green/90 transition-colors"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
