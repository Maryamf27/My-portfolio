import { useEffect, useRef, useState } from 'react'

interface UseTypewriterOptions {
  /** Delay between typed characters, in ms. */
  typeSpeed?: number
  /** Delay between deleted characters, in ms. */
  deleteSpeed?: number
  /** How long a fully typed phrase stays on screen, in ms. */
  holdTime?: number
}

interface TypewriterState {
  phrase: number
  char: number
  deleting: boolean
}

/**
 * Types a phrase out character by character, pauses, deletes it, then moves
 * on to the next one — the hero's rotating role line.
 */
export default function useTypewriter(
  phrases: string[],
  { typeSpeed = 65, deleteSpeed = 35, holdTime = 1400 }: UseTypewriterOptions = {},
): string {
  const [text, setText] = useState('')
  const state = useRef<TypewriterState>({ phrase: 0, char: 0, deleting: false })

  useEffect(() => {
    if (phrases.length === 0) return

    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const s = state.current
      const current = phrases[s.phrase]

      if (!s.deleting) {
        s.char += 1
        if (s.char > current.length) {
          s.deleting = true
          timer = setTimeout(tick, holdTime)
          return
        }
      } else {
        s.char -= 1
        if (s.char < 0) {
          s.deleting = false
          s.phrase = (s.phrase + 1) % phrases.length
          s.char = 0
        }
      }

      setText(phrases[s.phrase].slice(0, Math.max(s.char, 0)))
      timer = setTimeout(tick, s.deleting ? deleteSpeed : typeSpeed)
    }

    timer = setTimeout(tick, typeSpeed)
    return () => clearTimeout(timer)
  }, [phrases, typeSpeed, deleteSpeed, holdTime])

  return text
}
