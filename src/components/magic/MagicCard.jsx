import { useRef } from 'react'

export default function MagicCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const el = ref.current
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag ref={ref} onPointerMove={onPointerMove} className={`magic-card ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
