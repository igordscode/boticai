import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, animationPresets, defaultScrollConfig } from '../animations/gsapConfig'

/**
 * Hook for scroll-triggered animations
 * @param {Object} options - Animation options
 * @param {string} options.animation - Preset name from animationPresets
 * @param {Object} options.scrollConfig - ScrollTrigger configuration overrides
 * @param {Object} options.customFrom - Custom from values (overrides preset)
 * @param {Object} options.customTo - Custom to values (overrides preset)
 * @param {Array} options.deps - Dependencies array for useEffect
 */
export function useScrollAnimation({
    animation = 'fadeInUp',
    scrollConfig = {},
    customFrom = null,
    customTo = null,
    deps = []
} = {}) {
    const elementRef = useRef(null)
    const animationRef = useRef(null)

    useEffect(() => {
        const element = elementRef.current
        if (!element) return

        const preset = animationPresets[animation] || animationPresets.fadeInUp
        const fromVars = customFrom || preset.from
        const toVars = {
            ...(customTo || preset.to),
            scrollTrigger: {
                ...defaultScrollConfig,
                trigger: element,
                ...scrollConfig
            }
        }

        // Set initial state
        gsap.set(element, fromVars)

        // Create animation
        animationRef.current = gsap.to(element, toVars)

        return () => {
            if (animationRef.current) {
                animationRef.current.kill()
            }
        }
    }, deps)

    return elementRef
}

/**
 * Hook for timeline animations (non-scroll based)
 * @param {Function} createTimeline - Function that receives gsap and returns timeline
 * @param {Array} deps - Dependencies array
 */
export function useTimeline(createTimeline, deps = []) {
    const timelineRef = useRef(null)

    useEffect(() => {
        timelineRef.current = createTimeline(gsap)

        return () => {
            if (timelineRef.current) {
                timelineRef.current.kill()
            }
        }
    }, deps)

    return timelineRef
}

/**
 * Hook for parallax effect on scroll
 * @param {number} speed - Parallax speed multiplier (negative = opposite direction)
 */
export function useParallax(speed = 0.5) {
    const elementRef = useRef(null)

    useEffect(() => {
        const element = elementRef.current
        if (!element) return

        const animation = gsap.to(element, {
            y: () => speed * 100,
            ease: 'none',
            scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        })

        return () => {
            animation.kill()
        }
    }, [speed])

    return elementRef
}

/**
 * Hook for pinned scroll sections
 * @param {Object} options - Pin options
 */
export function usePinSection({
    pinSpacing = true,
    scrub = 1,
    start = 'top top',
    end = '+=100%'
} = {}) {
    const sectionRef = useRef(null)
    const triggerRef = useRef(null)

    useEffect(() => {
        const section = sectionRef.current
        if (!section) return

        triggerRef.current = ScrollTrigger.create({
            trigger: section,
            start,
            end,
            pin: true,
            pinSpacing,
            scrub
        })

        return () => {
            if (triggerRef.current) {
                triggerRef.current.kill()
            }
        }
    }, [pinSpacing, scrub, start, end])

    return sectionRef
}

export { gsap, ScrollTrigger }
