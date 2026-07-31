import type { CSSProperties } from 'react'

/** Keys of the icon set exposed by `components/ui/Icon`. */
export type IconName =
  | 'github'
  | 'linkedin'
  | 'twitter'
  | 'mail'
  | 'mailSimple'
  | 'download'
  | 'menu'
  | 'close'
  | 'chevronDown'
  | 'external'
  | 'cap'
  | 'badge'
  | 'code'
  | 'server'
  | 'database'
  | 'pin'
  | 'clock'
  | 'send'
  | 'check'
  | 'spinner'
  | 'image'
  | 'calendar'
  | 'expand'

export interface Profile {
  name: string
  role: string
  location: string
  email: string
  availability: string
  resumeUrl: string
  /** Empty string renders the monogram fallback instead of an <img>. */
  photo: string
}

export interface Socials {
  github: string
  linkedin: string
  twitter: string
  email: string
}

export interface NavSection {
  id: string
  label: string
  href: string
}

export interface HeroSymbol {
  text: string
  style: CSSProperties
  /** Float cycle length, in seconds. */
  duration: number
  /** Animation offset, in seconds. */
  delay: number
}

export interface Stat {
  value: string
  label: string
}

export interface Education {
  degree: string
  school: string
  period: string
}

export interface About {
  greeting: string
  intro: string
  education: Education
}

export interface ExperienceEntry {
  date: string
  role: string
  company: string
  points: string[]
}

export interface SkillCluster {
  icon: IconName
  title: string
  subtitle: string
  items: string[]
}

export interface Project {
  featured: boolean
  title: string
  description: string[]
  tech: string[]
  /** Omit (or leave empty) when the project isn't deployed — the button hides. */
  live?: string
  /** Omit (or leave empty) for private repos — the button hides. */
  github?: string
  /** Empty string renders the mock-window placeholder. */
  shot: string
  shotAlt: string
}

export interface ContactCopy {
  intro: string
  formTitle: string
  formSubtitle: string
}

export interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}

export type SubmitStatus = 'idle' | 'sending' | 'sent'

export interface Certificate {
  title: string
  issuer: string
  date: string
  intro: string
  skills: string[]
  /** Public verification link, when one exists. */
  credentialUrl?: string
  verified?: boolean
  shot: string
  shotAlt: string
}
