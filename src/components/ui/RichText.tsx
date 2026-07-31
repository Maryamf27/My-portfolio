import { Fragment } from 'react'

/**
 * Renders copy that contains `**bold**` spans, so emphasis can live in the
 * data file instead of being hard-coded into JSX.
 */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)

  return (
    <>
      {parts.map((part, index) =>
        // Odd indices are the captured groups, i.e. the emphasised spans.
        index % 2 === 1 ? (
          <strong key={index} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  )
}
