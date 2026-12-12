import { useEffect } from 'react'

export default function useScrollReveal() {
  useEffect(() => {
    const preference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (preference.matches || !('IntersectionObserver' in window)) {
      return
    }

    const elements = document.querySelectorAll<HTMLElement>(
      '.case-project, .editorial-section, .about-section, .contact-section'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('motion-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -30px 0px',
      }
    )

    elements.forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('motion-pending')
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
      elements.forEach((element) => {
        element.classList.remove('motion-pending', 'motion-visible')
      })
    }
  }, [])
}
