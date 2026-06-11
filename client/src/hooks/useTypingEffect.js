import { useEffect, useRef } from 'react'

export function useTypingEffect(roles, elementRef) {
  useEffect(() => {
    let roleIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timer

    function type() {
      const current = roles[roleIndex]
      if (!elementRef.current) return

      if (!isDeleting) {
        elementRef.current.textContent = current.slice(0, ++charIndex)
        if (charIndex === current.length) {
          isDeleting = true
          timer = setTimeout(type, 1800)
          return
        }
      } else {
        elementRef.current.textContent = current.slice(0, --charIndex)
        if (charIndex === 0) {
          isDeleting = false
          roleIndex = (roleIndex + 1) % roles.length
        }
      }
      timer = setTimeout(type, isDeleting ? 60 : 90)
    }

    type()
    return () => clearTimeout(timer)
  }, [roles, elementRef])
}
