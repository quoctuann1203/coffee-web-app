'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CategoryTabs } from '@/components/cafe/category-tabs'
import { MenuItemCard } from '@/components/cafe/menu-item-card'
import { categories, drinks, type CategoryId } from '@/components/cafe/data'

export default function MenuPage() {
  const [active, setActive] = useState<CategoryId>('truyen-thong')

  const activeLabel = categories.find((c) => c.id === active)?.label ?? ''
  const items = drinks.filter((d) => d.category === active)

  return (
    <div className="mx-auto min-h-screen max-w-md bg-background">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-md items-center gap-3 px-5 py-4">
          <Link
            href="/"
            aria-label="Quay lại trang chủ"
            className="flex size-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </Link>
          <h1 className="font-serif text-xl font-semibold text-foreground">Thực đơn</h1>
        </div>
      </header>

      <CategoryTabs active={active} onChange={setActive} />

      <main className="px-5 pb-16 pt-3">
        <p className="mb-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{items.length} món</span> · {activeLabel}
        </p>

        <div className="flex flex-col gap-3">
          {items.map((drink) => (
            <MenuItemCard key={drink.id} drink={drink} />
          ))}
        </div>
      </main>
    </div>
  )
}
