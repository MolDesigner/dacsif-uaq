import { useCallback, useEffect, useRef, useState } from 'react'

const EXIT_MS = 160

export default function useExitClose(onClose) {
  const [closing, setClosing] = useState(false)
  const timer = useRef(0)
  const opener = useRef(null)

  useEffect(() => {
    opener.current = document.activeElement
    return () => {
      clearTimeout(timer.current)
      const el = opener.current
      if (el && typeof el.focus === 'function' && document.contains(el)) el.focus({ preventScroll: true })
    }
  }, [])

  const requestClose = useCallback(() => {
    if (timer.current) return
    setClosing(true)
    timer.current = window.setTimeout(onClose, EXIT_MS)
  }, [onClose])

  return [closing, requestClose]
}
