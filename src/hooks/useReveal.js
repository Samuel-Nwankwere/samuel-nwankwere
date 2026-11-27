import { useEffect, useRef } from 'react'

// Adds the class "is-visible" to an element when it scrolls into view.
// Use it together with the "reveal" CSS class (see index.css).
//
// Example:
//   const ref = useReveal()
//   return <div ref={ref} className="reveal">...</div>
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Older browsers: just show the element.
    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.unobserve(element) // only animate once
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return ref
}
