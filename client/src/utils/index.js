/**
 * Utility helpers for Akarshit Kumar Portfolio
 */

/**
 * Smoothly scroll to a section by ID
 */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

/**
 * Animate a number counter from 0 to target
 */
export function animateCounter(el, target, suffix = '') {
  let current = 0
  const step = Math.ceil(target / 30)
  const timer = setInterval(() => {
    current = Math.min(current + step, target)
    el.textContent = current + suffix
    if (current >= target) clearInterval(timer)
  }, 50)
}

/**
 * Debounce a function call
 */
export function debounce(fn, delay = 200) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Format a date string
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
  })
}
