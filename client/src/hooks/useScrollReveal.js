import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Animate counters inside revealed elements
            entry.target.querySelectorAll('[data-count]').forEach(animateCounter)
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) =>
      observer.observe(el)
    )
    return () => observer.disconnect()
  }, [])
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'))
  const suffix = el.dataset.suffix || ''
  let current = 0
  const step = Math.ceil(target / 30)
  const timer = setInterval(() => {
    current = Math.min(current + step, target)
    el.textContent = current + suffix
    if (current >= target) clearInterval(timer)
  }, 50)
}
