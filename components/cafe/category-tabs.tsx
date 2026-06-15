'use client'

import { categories, type CategoryId } from './data'

export function CategoryTabs({
  active,
  onChange,
}: {
  active: CategoryId
  onChange: (id: CategoryId) => void
}) {
  return (
    <div className="sticky top-[69px] z-20 bg-background/85 backdrop-blur-md">
      <div
        className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Danh mục đồ uống"
      >
        {categories.map((cat) => {
          const isActive = cat.id === active
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(cat.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all active:scale-95 ${
                isActive
                  ? 'bg-accent text-accent-foreground shadow-sm shadow-accent/40'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
