'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { SiteHeader } from '@/components/cafe/site-header'
import { HeroSlider } from '@/components/cafe/hero-slider'
import { BrandStory } from '@/components/cafe/brand-story'
import { Bestsellers } from '@/components/cafe/bestsellers'
import { formatVnd } from '@/components/cafe/data'
import { useCart } from '@/components/cafe/cart-context'

export default function Page() {
  const { count, subtotal } = useCart()

  return (
    <div className="mx-auto min-h-screen max-w-md bg-background">
      <SiteHeader cartCount={count} />

      <main className="pb-28">
        <HeroSlider />
        <BrandStory />
        <Bestsellers />
      </main>

      {/* Floating cart bar */}
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40">
          <div className="mx-auto max-w-md px-5 pb-5">
            <Link
              href="/cart"
              className="flex w-full items-center justify-between rounded-full bg-primary px-5 py-4 text-primary-foreground shadow-lg shadow-foreground/20 transition-transform active:scale-[0.98]"
            >
              <span className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
                  {count}
                </span>
                <span className="flex items-center gap-1.5 text-sm font-medium">
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  Xem giỏ hàng
                </span>
              </span>
              <span className="text-sm font-semibold">{formatVnd(subtotal)}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
