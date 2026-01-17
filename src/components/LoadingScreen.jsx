import { useEffect, useState, useRef } from 'react'
import { gsap } from '../animations/gsapConfig'

const PARTICLE_COUNT = 20
const LOADING_DURATION = 2500 // ms

export default function LoadingScreen({ onComplete }) {
    const [isVisible, setIsVisible] = useState(true)
    const [progress, setProgress] = useState(0)
    const containerRef = useRef(null)
    const particlesRef = useRef([])
    const logoRef = useRef(null)
    const progressRef = useRef(null)

    useEffect(() => {
        if (!containerRef.current) return

        const tl = gsap.timeline({
            onComplete: () => {
                // Fade out the loading screen
                gsap.to(containerRef.current, {
                    opacity: 0,
                    duration: 0.5,
                    ease: 'power2.inOut',
                    onComplete: () => {
                        setIsVisible(false)
                        onComplete?.()
                    }
                })
            }
        })

        // Animate particles converging to center
        particlesRef.current.forEach((particle, i) => {
            if (!particle) return

            const angle = (i / PARTICLE_COUNT) * Math.PI * 2
            const radius = 150 + Math.random() * 100
            const startX = Math.cos(angle) * radius
            const startY = Math.sin(angle) * radius
            const delay = Math.random() * 0.5

            gsap.set(particle, {
                x: startX,
                y: startY,
                scale: 0.5 + Math.random() * 0.5,
                opacity: 0
            })

            tl.to(particle, {
                x: 0,
                y: 0,
                scale: 0,
                opacity: 1,
                duration: 1.5,
                ease: 'power2.inOut',
                delay
            }, 0)
        })

        // Logo fade in after particles converge
        tl.fromTo(logoRef.current,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
            1.2
        )

        // Progress bar animation
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + (100 / (LOADING_DURATION / 50))
                return newProgress >= 100 ? 100 : newProgress
            })
        }, 50)

        const timeout = setTimeout(() => {
            clearInterval(progressInterval)
            setProgress(100)
        }, LOADING_DURATION)

        return () => {
            clearInterval(progressInterval)
            clearTimeout(timeout)
            tl.kill()
        }
    }, [onComplete])

    if (!isVisible) return null

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[9999] bg-botica-dark flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-botica-dark via-slate-900 to-botica-dark" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,150,0.1)_0%,transparent_70%)]" />

            {/* Particles container */}
            <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Particles */}
                {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
                    <div
                        key={i}
                        ref={el => particlesRef.current[i] = el}
                        className="absolute w-3 h-3 rounded-full"
                        style={{
                            backgroundColor: i % 3 === 0
                                ? '#00C896'
                                : i % 3 === 1
                                    ? '#10B981'
                                    : '#34D399',
                            boxShadow: '0 0 10px currentColor'
                        }}
                    />
                ))}

                {/* Logo */}
                <div
                    ref={logoRef}
                    className="absolute flex flex-col items-center opacity-0"
                >
                    <div className="text-5xl font-bold text-white tracking-wider">
                        Bot<span className="text-botica-green">Ic</span>A
                    </div>
                    <div className="text-sm text-botica-green/70 mt-1 tracking-widest">
                        GUARANÍ
                    </div>
                </div>
            </div>

            {/* Loading text and progress */}
            <div className="mt-12 flex flex-col items-center">
                <p className="text-gray-400 text-sm mb-4 animate-pulse">
                    Preparando tu experiencia...
                </p>

                {/* Progress bar */}
                <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        ref={progressRef}
                        className="h-full bg-gradient-to-r from-botica-green to-emerald-400 rounded-full transition-all duration-100"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Progress percentage */}
                <span className="text-botica-green/50 text-xs mt-2 font-mono">
                    {Math.round(progress)}%
                </span>
            </div>
        </div>
    )
}
