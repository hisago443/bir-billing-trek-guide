import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Emblem } from '@/components/ui/Emblem'
import { SECTIONS } from '@/content/sections'
import { GUIDE_LINKS } from '@/content/site'
import { Logo } from './Logo'
import './menu.css'

interface MenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Five long banners drop from the top; everything practical sits underneath. */
export function Menu({ open, onOpenChange }: MenuProps) {
  const close = () => onOpenChange(false)
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Content className="menu" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="page-x flex h-16 shrink-0 items-center justify-between">
            <Link to="/" onClick={close} viewTransition aria-label="Bir Billing, home" className="rounded-sm">
              <Logo />
            </Link>
            <Dialog.Close className="grid h-11 w-11 place-items-center rounded-[3px] hover:bg-white/15" aria-label="Close the menu">
              <X size={26} strokeWidth={2.4} />
            </Dialog.Close>
          </div>

          <ul className="menu-banners">
            {SECTIONS.map((section, i) => (
              <li key={section.id} style={{ '--i': i } as CSSProperties}>
                <Link to={section.path} onClick={close} viewTransition className={`${section.tone} menu-banner cloth frayed hemmed`}>
                  <Emblem id={section.id} className="menu-emblem" />
                  <span className="font-display text-[clamp(2.3rem,5.6vw,6rem)] font-extrabold leading-[0.8] tracking-tight">{section.verb}</span>
                  <span className="narrow text-[1.05rem] font-semibold leading-tight">{section.plain}</span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="page-x menu-links">
            {GUIDE_LINKS.map(link => (
              <li key={link.to}>
                <Link to={link.to} onClick={close} viewTransition className="group block rounded-sm py-1.5">
                  <span className="font-display text-[1.45rem] font-bold leading-tight underline-offset-4 group-hover:underline">{link.label}</span>
                  <span className="narrow block text-sm leading-snug text-white/75">{link.hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
