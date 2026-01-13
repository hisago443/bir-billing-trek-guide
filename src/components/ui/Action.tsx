import clsx from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

/** The site's one button shape: a garment label with a line of stitches. */

type Look = 'ink' | 'cloth' | 'outline'

const LOOKS: Record<Look, string> = {
  ink: 'bg-ink text-white hover:bg-black',
  cloth: 'cloth text-ink',
  outline: 'bg-transparent text-ink shadow-[inset_0_0_0_2px_currentColor]',
}

const SHAPE =
  'stitched inline-flex items-center justify-center gap-2 rounded-[3px] px-6 pb-3 pt-3.5 text-center font-sans text-[1.0625rem] font-bold leading-none narrow transition-colors active:translate-y-px'

interface ActionLinkProps {
  to: string
  look?: Look
  className?: string
  children: ReactNode
}

const isExternal = (to: string) => /^(https?:|tel:|mailto:)/.test(to)

export function ActionLink({ to, look = 'ink', className, children }: ActionLinkProps) {
  const classes = clsx(SHAPE, LOOKS[look], className)
  if (isExternal(to)) {
    return (
      <a href={to} className={classes} target="_blank" rel="noreferrer">
        {children}
        <span className="sr-only"> (opens a new tab)</span>
      </a>
    )
  }
  return (
    <Link to={to} viewTransition className={classes}>
      {children}
    </Link>
  )
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  look?: Look
}

export function ActionButton({ look = 'ink', className, type = 'button', ...rest }: ActionButtonProps) {
  return <button type={type} className={clsx(SHAPE, LOOKS[look], 'disabled:opacity-40', className)} {...rest} />
}
