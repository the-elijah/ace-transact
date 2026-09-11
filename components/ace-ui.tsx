import * as React from 'react'
import { Search, Smile } from 'lucide-react'

/**
 * AceTransact UI kit — the reference-matched primitives shared by every page.
 *
 * Signature elements taken from the design references:
 *   - cream headings on the espresso canvas (PageHeader)
 *   - white pill search field (SearchPill)
 *   - pure-white oversized rounded cards with a deep soft shadow (AceCard)
 *   - circular clay icon badge anchored to a card corner (BadgeIcon)
 *   - tan quantity chips and a clay pill call-to-action (Chip / PillButton)
 *
 * All of these are plain (server-safe) components so both server and client
 * trees can use them. Styling lives in app/globals.css (.ace-* classes).
 */

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  action?: React.ReactNode
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 pt-6 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:pt-8">
      <div>
        {eyebrow && (
          <p className="ace-on-dark-soft text-sm font-semibold tracking-wide">
            {eyebrow}
          </p>
        )}
        <h1 className="ace-section-title mt-1 text-[2rem] leading-tight sm:text-[2.5rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="ace-on-dark-soft mt-2 max-w-xl text-sm sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}

export function SearchPill({
  placeholder = 'Search',
  className = '',
}: {
  placeholder?: string
  className?: string
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#b3a397]" />
      <input
        type="search"
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-12 w-full rounded-full border-0 bg-white pl-11 pr-5 text-[0.95rem] text-[#1c1310] shadow-[0_18px_34px_-20px_rgba(44,12,4,.85)] outline-none placeholder:text-[#b3a397] focus:ring-2 focus:ring-white/60"
      />
    </div>
  )
}

/** The signature surface: pure white, oversized radius, deep soft shadow. */
export function AceCard({
  className = '',
  badge,
  children,
  ...props
}: React.ComponentProps<'div'> & { badge?: React.ReactNode }) {
  return (
    <div className={`ace-card relative ${className}`} {...props}>
      {badge}
      {children}
    </div>
  )
}

/** Circular clay icon badge used as the corner mark on cards. */
export function BadgeIcon({
  icon,
  className = '-right-3 -top-3',
}: {
  icon?: React.ReactNode
  className?: string
}) {
  return (
    <span className={`ace-badge absolute z-10 ${className}`}>
      {icon ?? <Smile className="h-5 w-5" />}
    </span>
  )
}

export function PillButton({
  className = '',
  children,
  ...props
}: React.ComponentProps<'button'>) {
  return (
    <button type="button" className={`ace-pill px-6 py-3 text-sm ${className}`} {...props}>
      {children}
    </button>
  )
}

/** Small tan chip (reference: the +/- quantity control). */
export function Chip({
  className = '',
  children,
  ...props
}: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={`ace-chip-tan h-8 w-8 text-base font-bold ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export function StatCard({
  label,
  value,
  hint,
  tone = 'ink',
}: {
  label: string
  value: React.ReactNode
  hint?: string
  tone?: 'ink' | 'positive' | 'negative' | 'accent'
}) {
  const toneClass =
    tone === 'positive'
      ? 'text-[#3f7a55]'
      : tone === 'negative'
        ? 'text-[#b3452f]'
        : tone === 'accent'
          ? 'text-[#8c6f58]'
          : 'text-[#1c1310]'
  return (
    <AceCard className="p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#7a675c]">
        {label}
      </p>
      <p className={`mt-2 text-2xl font-bold ${toneClass}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-[#7a675c]">{hint}</p>}
    </AceCard>
  )
}

/** White list row with a compact icon tile, used for assets / activity / users. */
export function ListRow({
  icon,
  title,
  meta,
  value,
  accent,
  onClick,
}: {
  icon?: React.ReactNode
  title: React.ReactNode
  meta?: React.ReactNode
  value?: React.ReactNode
  accent?: React.ReactNode
  onClick?: () => void
}) {
  const inner = (
    <div className="flex items-center gap-4">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-base font-bold text-[#1c1310]"
        style={{ background: '#f3e7dc' }}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.98rem] font-semibold text-[#1c1310]">{title}</p>
        {meta && <p className="mt-0.5 truncate text-xs text-[#7a675c]">{meta}</p>}
      </div>
      {value && (
        <div className="shrink-0 text-right text-sm font-bold text-[#1c1310]">{value}</div>
      )}
      {accent && <div className="shrink-0">{accent}</div>}
    </div>
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full rounded-3xl bg-[#faf2ea] p-4 text-left transition hover:bg-[#f6ece3]"
      >
        {inner}
      </button>
    )
  }

  return <div className="rounded-3xl bg-[#faf2ea] p-4">{inner}</div>
}

/** Inline clay-tinted tag (payment methods, roles, tags). */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#f3e7dc] px-3 py-1 text-xs font-semibold text-[#4a3a32]">
      {children}
    </span>
  )
}

/** Pill tab bar (admin / super-admin section switcher). */
export function TabBar<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: T; label: string; icon?: React.ReactNode }[]
  active: T
  onChange: (id: T) => void
}) {
  return (
    <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
      {tabs.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex min-w-max items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              isActive
                ? 'bg-white text-[#1c1310] shadow-[0_16px_30px_-18px_rgba(44,12,4,.9)]'
                : 'ace-glass ace-on-dark hover:brightness-110'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
