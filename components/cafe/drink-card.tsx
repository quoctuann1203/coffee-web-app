'use client'

import { Plus, Check } from 'lucide-react'
import { useState } from 'react'
import { type Drink, formatVnd } from './data'
import { useCart } from './cart-context'

export function DrinkCard({ drink }: { drink: Drink }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem({
      drinkId: drink.id,
      name: drink.name,
      image: drink.image,
      unitPrice: drink.price,
      qty: 1,
      size: 'S',
      sugar: '100%',
      ice: 'Bình thường',
      toppings: [],
    })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-card">
      <div className="relative aspect-square w-full overflow-hidden">
        <img
          src={drink.image || '/placeholder.svg'}
          alt={drink.name}
          className="size-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-foreground backdrop-blur-sm">
          {drink.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3">
        <h3 className="font-serif text-base font-semibold leading-snug text-foreground">
          {drink.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {drink.note}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">
            {formatVnd(drink.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Thêm ${drink.name} vào giỏ`}
            className={`flex size-9 items-center justify-center rounded-full transition-all active:scale-90 ${
              added
                ? 'bg-accent text-accent-foreground'
                : 'bg-primary text-primary-foreground hover:opacity-90'
            }`}
          >
            {added ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Plus className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
