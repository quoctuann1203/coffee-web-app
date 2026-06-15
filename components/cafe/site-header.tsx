'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

export function SiteHeader({ cartCount }: { cartCount: number }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-center justify-between px-5 py-4">
        <div className="flex items-baseline gap-1.5">
          <span className="font-serif text-2xl font-semibold leading-none text-foreground">
            Nâu
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            coffee
          </span>
        </div>

        <Link
          href="/cart"
          aria-label={`Giỏ hàng, ${cartCount} món`}
          className="relative flex size-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <ShoppingBag className="size-5" aria-hidden="true" />
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}
