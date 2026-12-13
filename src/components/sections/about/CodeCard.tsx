import type { ReactNode } from 'react'
import { stats } from '../../../data/site'
import CountUp from '../../ui/CountUp'

/* --- syntax tokens, matching the original .c-* colour classes --- */
const Kw = ({ children }: { children: ReactNode }) => (
  <span className="text-[#c9a8ff]">{children}</span>
)
const Key = ({ children }: { children: ReactNode }) => (
  <span className="text-[#8fd3c7]">{children}</span>
)
const Str = ({ children }: { children: ReactNode }) => (
  <span className="text-brand-bright">{children}</span>
)
const Punc = ({ children }: { children: ReactNode }) => (
  <span className="text-muted">{children}</span>
)
const Comment = ({ children }: { children: ReactNode }) => (
  <span className="text-dim">{children}</span>
)

/**
 * The `about.js` editor card: macOS-style title bar, a syntax-highlighted
 * object literal, and the stats strip along the bottom.
 */
export default function CodeCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]">
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-line bg-white/1.5 px-4.5 py-3.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2.5 font-mono text-xs text-muted">about.js</span>
      </div>

      {/* source */}
      <pre className="overflow-x-auto px-6 py-6.5 font-mono text-[13.5px] leading-8">
        <code>
          <Kw>const</Kw> <Key>developer</Key> <Punc>= {'{'}</Punc>
          {'\n  '}
          <Key>name</Key>
          <Punc>:</Punc> <Str>"Maryam Fatima"</Str>
          <Punc>,</Punc>
          {'\n  '}
          <Key>role</Key>
          <Punc>:</Punc> <Str>"MERN Stack Developer"</Str>
          <Punc>,</Punc>
          {'\n  '}
          <Key>stack</Key>
          <Punc>:</Punc> <Punc>[</Punc>
          <Str>"Next.js"</Str>
          <Punc>,</Punc> <Str>"TypeScript"</Str>
          <Punc>,</Punc> <Str>"PostgreSQL"</Str>
          <Punc>,</Punc> <Str>"MongoDB"</Str>
          <Punc>],</Punc>
          {'\n  '}
          <Key>bio</Key>
          <Punc>:</Punc> <Str>"Building full-stack apps</Str>
          {'\n    '}
          <Str>with clean, type-safe code and</Str>
          {'\n    '}
          <Str>high-performance, responsive UIs."</Str>
          <Punc>,</Punc>
          {'\n  '}
          <Key>education</Key>
          <Punc>:</Punc> <Str>"BS Computer Science"</Str>
          <Punc>,</Punc>
          {'\n  '}
          <Key>status</Key>
          <Punc>:</Punc> <Str>"Open to opportunities"</Str>
          {'\n'}
          <Punc>{'}'};</Punc>
          {'\n\n'}
          <Comment>// exported for collaboration</Comment>
          {'\n'}
          <Kw>export default</Kw> <Key>developer</Key>
          <Punc>;</Punc>
        </code>
      </pre>

      {/* stats — mt/pt keep the divider clear of the code block above it, and
          the row gap stops wrapped stats from crowding on narrow screens */}
      <div className="px-6 pb-7">
        <div className="mt-4 flex flex-wrap gap-x-9 gap-y-7 border-t border-line pt-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <CountUp
                value={stat.value}
                className="font-display text-[1.8rem] font-bold text-brand-bright"
              />
              <span className="font-mono text-[11px] tracking-[0.06em] text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
