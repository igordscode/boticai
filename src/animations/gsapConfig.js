import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Default configuration for scroll animations
export const defaultScrollConfig = {
    trigger: null,
    start: 'top 80%',
    end: 'bottom 20%',
    toggleActions: 'play none none reverse',
    markers: false // Set to true for debugging
}

// Ease presets
export const easePresets = {
    smooth: 'power2.out',
    bounce: 'elastic.out(1, 0.5)',
    snap: 'back.out(1.7)',
    dramatic: 'power4.out',
    gentle: 'sine.inOut'
}

// Animation presets
export const animationPresets = {
    fadeIn: {
        from: { opacity: 0 },
        to: { opacity: 1, duration: 0.6, ease: easePresets.smooth }
    },
    fadeInUp: {
        from: { opacity: 0, y: 50 },
        to: { opacity: 1, y: 0, duration: 0.8, ease: easePresets.smooth }
    },
    fadeInDown: {
        from: { opacity: 0, y: -50 },
        to: { opacity: 1, y: 0, duration: 0.8, ease: easePresets.smooth }
    },
    fadeInLeft: {
        from: { opacity: 0, x: -100 },
        to: { opacity: 1, x: 0, duration: 0.8, ease: easePresets.smooth }
    },
    fadeInRight: {
        from: { opacity: 0, x: 100 },
        to: { opacity: 1, x: 0, duration: 0.8, ease: easePresets.smooth }
    },
    scaleIn: {
        from: { opacity: 0, scale: 0.8 },
        to: { opacity: 1, scale: 1, duration: 0.6, ease: easePresets.bounce }
    },
    rotateIn: {
        from: { opacity: 0, rotation: -15 },
        to: { opacity: 1, rotation: 0, duration: 0.8, ease: easePresets.snap }
    }
}

// Stagger configuration
export const staggerConfigs = {
    fast: { each: 0.1, from: 'start' },
    medium: { each: 0.15, from: 'start' },
    slow: { each: 0.25, from: 'start' },
    center: { each: 0.1, from: 'center' },
    edges: { each: 0.1, from: 'edges' }
}

export { gsap, ScrollTrigger }
