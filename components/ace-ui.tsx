import type { ReactNode } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Shared primitives for the "warm roast" design system.
 *
 * These mirror the four reference screens: pure-white oversized cards with a
 * soft deep shadow, an optional circular clay badge docked into a notch cut
 * out of the card's top-right corner, tan inner panels/chips, and full-width
 * clay pill CTAs. Colours are read from the tokens declared in globals.css.
 */

/* ------------------------------------------------------------------- card -- */

export function AceCard({
  badge,
  notched,
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  /** Circular clay badge docked into the card's top-right notch. */
  badge?: ReactNode
  /** Cut the top-right notch even when no badge is supplied. */
  notched?: boolean
}) {
  if (!badge && !notched) {
    return (
      <div className={cn('ace-card', className)} {...props}>
        {children}
      </div>
    )
  }

  return (
    <div className="ace-notch-wrap">
      <div className={cn('ace-notch-card', className)} {...props}>
        {children}
      </div>
      {badge ? <span className="ace-corner-badge">{badge}</span> : null}
    </div>
  )
}

/** The circular clay badge (44px) used in the card's top-right corner. */
export function BadgeIcon({ icon, className }: { icon: ReactNode; className?: string }) {
  return <span className={cn('grid place-items-center leading-none', className)}>{icon}</span>
}

/* ----------------------------------------------------------------- header -- */

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  search,
  action,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  /** Renders the reference's white pill search field under the title. */
  search?: string
  action?: ReactNode
}) {
  return (
    <header className="mb-6">
      {eyebrow ? <p className="ace-display-soft">{eyebrow}</p> : null}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="ace-display">{title}</h1>
          {subtitle ? <p className="ace-on-dark-soft mt-2 max-w-xl text-sm">{subtitle}</p> : null}
        </div>
        {action ? <div className="flex items-center gap-2">{action}</div> : null}
      </div>
      {search ? (
        <div className="ace-search mt-5 max-w-xl">
          <Search className="h-4 w-4 shrink-0 text-[#9c8c80]" />
          <input placeholder={search} aria-label={search} />
        </div>
      ) : null}
    </header>
  )
}

/** White pill search field on its own. */
export function SearchPill({ placeholder = 'Search', className }: { placeholder?: string; className?: string }) {
  return (
    <div className={cn('ace-search', className)}>
      <Search className="h-4 w-4 shrink-0 text-[#9c8c80]" />
      <input placeholder={placeholder} aria-label={placeholder} />
    </div>
  )
}

/* --------------------------------------------------------------- controls -- */

export function PillButton({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  return (
    <button type="button" className={cn('ace-btn', className)} {...props}>
      {children}
    </button>
  )
}

export function SoftButton({ className, children, ...props }: React.ComponentProps<'button'>) {
  return (
    <button type="button" className={cn('ace-btn-soft', className)} {...props}>
      {children}
    </button>
  )
}

/** Tan pill tag (reference "category" pill). */
export function Tag({ children, tone = 'tan' }: { children: ReactNode; tone?: 'tan' | 'clay' | 'gold' | 'green' | 'red' }) {
  const tones = {
    tan: 'ace-tag',
    clay: 'ace-tag-strong',
    gold: 'ace-tag-gold',
    green: 'ace-tag-green',
    red: 'ace-tag-red',
  } as const
  return <span className={tones[tone]}>{children}</span>
}

/** Square +/− quantity chip. */
export function Chip({ tone = 'solid', children }: { tone?: 'solid' | 'soft'; children: ReactNode }) {
  return <span className={tone === 'solid' ? 'ace-chip' : 'ace-chip-soft'}>{children}</span>
}

/* ------------------------------------------------------------ data pieces -- */

export function StatCard({
  label,
  value,
  hint,
  icon,
  badge,
}: {
  label: string
  value: string
  hint?: string
  icon?: ReactNode
  badge?: ReactNode
}) {
  return (
    <AceCard badge={badge} className="p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="ace-label">{label}</p>
        {icon ? <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f3e7dc] text-[#6f5541]">{icon}</span> : null}
      </div>
      <p className="ace-value mt-3 text-[1.65rem] leading-none">{value}</p>
      {hint ? <p className="mt-2 text-xs text-[#7a675c]">{hint}</p> : null}
    </AceCard>
  )
}

export function ListRow({
  icon,
  title,
  subtitle,
  value,
  valueTone = 'ink',
  className,
}: {
  icon?: ReactNode
  title: string
  subtitle?: string
  value?: string
  valueTone?: 'ink' | 'clay' | 'green' | 'red' | 'gold'
  className?: string
}) {
  const tones = {
    ink: 'text-[#1c1310]',
    clay: 'text-[#6f5541]',
    green: 'text-[#3f7a55]',
    red: 'text-[#b3452f]',
    gold: 'text-[#9a6c14]',
  } as const
  return (
    <div className={cn('ace-row', className)}>
      {icon ? (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f0e2d3] text-[#6f5541]">{icon}</span>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-[#1c1310]">{title}</p>
        {subtitle ? <p className="truncate text-xs text-[#7a675c]">{subtitle}</p> : null}
      </div>
      {value ? <p className={cn('shrink-0 text-sm font-bold', tones[valueTone])}>{value}</p> : null}
    </div>
  )
}

/** Soft tinted notice block (KYC prompts, escrow warnings, system alerts). */
export function Notice({
  tone = 'neutral',
  icon,
  title,
  children,
  action,
}: {
  tone?: 'neutral' | 'info' | 'warn' | 'success' | 'danger'
  icon?: ReactNode
  title: string
  children?: ReactNode
  action?: ReactNode
}) {
  const tones = {
    neutral: 'bg-[#faf2ea] text-[#4a3a32]',
    info: 'bg-[#f0e2d3] text-[#4a3a32]',
    warn: 'bg-[#fdf3e2] text-[#4a3a32]',
    success: 'bg-[#dceade] text-[#2f6040]',
    danger: 'bg-[#f6dcd5] text-[#4a3a32]',
  } as const
  return (
    <div className={cn('rounded-[22px] p-4 sm:p-5', tones[tone])}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          {icon ? <span className="mt-0.5 shrink-0">{icon}</span> : null}
          <div>
            <p className="text-sm font-bold">{title}</p>
            {children ? <p className="mt-1 text-sm opacity-85">{children}</p> : null}
          </div>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  )
}

/** Pill tab strip (used by the admin + super-admin tab bars). */
export function TabBar<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: T; label: string; icon?: ReactNode }[]
  active: T
  onChange: (id: T) => void
}) {
  return (
    <div className="ace-tabstrip">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          data-active={tab.id === active}
          className="ace-tab"
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  )
}

/** Labelled progress / health bar. */
export function ProgressRow({ label, hint, value }: { label: string; hint?: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#1c1310]">{label}</p>
          {hint ? <p className="text-xs text-[#7a675c]">{hint}</p> : null}
        </div>
        <span className="text-sm font-bold text-[#6f5541]">{Math.round(value)}%</span>
      </div>
      <div className="ace-progress mt-2">
        <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
    </div>
  )
}

/** Small labelled form field wrapper. */
export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="ace-label mb-2 block">{label}</span>
      {children}
      {hint ? <span className="mt-2 block text-xs text-[#7a675c]">{hint}</span> : null}
    </label>
  )
}
