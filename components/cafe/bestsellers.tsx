'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { drinks } from './data'
import { DrinkCard } from './drink-card'

export function Bestsellers() {
  const featured = drinks.slice(0, 6)

  return (
    <section className="px-5 pb-16 pt-2">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
            Gọi món
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground">
            Must Try
          </h2>
        </div>
        <Link
          href="/menu"
          className="flex items-center gap-1 pb-1 text-xs font-medium text-accent transition-opacity hover:opacity-80"
        >
          Xem tất cả
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {featured.map((drink) => (
          <DrinkCard key={drink.id} drink={drink} />
        ))}
      </div>
    </section>
  )
}
