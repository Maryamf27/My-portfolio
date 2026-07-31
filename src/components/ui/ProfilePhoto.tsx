import { profile } from '../../data/site'

/** Initials shown while no photo file has been dropped into /public. */
function monogram(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

/**
 * Circular avatar wrapped in the conic emerald ring, with an inner vignette
 * matching the original `.photo-frame` / `.photo-inner` pair.
 */
export default function ProfilePhoto() {
  return (
    <div className="relative mb-9 size-[200px] animate-fade-up [animation-delay:0.1s] min-[640px]:size-[290px]">
      {/* halo: light blooms out of the frame, fades, repeats — two offset
          layers so the pulse feels continuous rather than strobed */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-halo rounded-full bg-brand/25 blur-xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-halo rounded-full border border-brand/50 [animation-delay:1.5s]"
      />

      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_200deg,var(--color-brand),var(--color-brand-deep)_45%,var(--color-brand)_100%)] p-1 shadow-[0_0_24px_rgb(52_211_153/0.25)]">
        <div className="relative size-full rounded-full bg-base p-[5px]">
          {profile.photo ? (
            <img
              src={profile.photo}
              alt={profile.name}
              className="size-full rounded-full object-cover [filter:saturate(0.9)_hue-rotate(-5deg)_brightness(0.95)_contrast(1.03)]"
            />
          ) : (
            <div className="flex size-full items-center justify-center rounded-full bg-soft font-display text-5xl font-bold text-brand-bright min-[640px]:text-7xl">
              {monogram(profile.name)}
            </div>
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] rounded-full shadow-[inset_0_0_34px_10px_rgb(5_8_6/0.55)]"
          />
        </div>
      </div>
    </div>
  )
}
