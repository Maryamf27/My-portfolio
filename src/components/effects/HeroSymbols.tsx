import { heroSymbols } from '../../data/site'

/**
 * Floating code glyphs drifting behind the hero copy. Purely decorative, so
 * it's hidden from assistive tech and dropped entirely on small screens.
 */
export default function HeroSymbols() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-1 overflow-hidden max-[760px]:hidden"
    >
      {heroSymbols.map((symbol, index) => (
        <span
          key={`${symbol.text}-${index}`}
          style={{
            ...symbol.style,
            animationDuration: `${symbol.duration}s`,
            animationDelay: `${symbol.delay}s`,
          }}
          className="absolute animate-symbol-float font-mono font-medium whitespace-nowrap text-brand opacity-[0.14] select-none [text-shadow:0_0_20px_rgb(52_211_153/0.3)]"
        >
          {symbol.text}
        </span>
      ))}
    </div>
  )
}
