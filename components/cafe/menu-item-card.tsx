'use client'

import Link from 'next/link'
import { Plus } from 'lucide-react'
import { type Drink, formatVnd } from './data'

export function MenuItemCard({ drink }: { drink: Drink }) {
  return (
    <Link
      href={`/menu/${drink.id}`}
      className="group flex gap-3.5 rounded-3xl bg-card p-3 transition-colors active:bg-secondary"
    >
      <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl">
        <img
          src={drink.image || '/placeholder.svg'}
          alt={drink.name}
          className="size-full object-cover transition-transform duration-300 group-active:scale-105"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-0.5">
        <h3 className="font-serif text-base font-semibold leading-snug text-foreground">
          {drink.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {drink.note}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-sm font-semibold text-foreground">
            {formatVnd(drink.price)}
          </span>
          <span
            className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-active:scale-90"
            aria-hidden="true"
          >
            <Plus className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}
