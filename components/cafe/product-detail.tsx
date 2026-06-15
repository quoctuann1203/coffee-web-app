'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Minus, Plus, Check } from 'lucide-react'
import {
  type Drink,
  formatVnd,
  sizeOptions,
  sugarOptions,
  iceOptions,
  toppingOptions,
} from './data'

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-95 ${
        selected
          ? 'border-accent bg-accent text-accent-foreground shadow-sm shadow-accent/30'
          : 'border-border bg-card text-foreground hover:border-accent/60'
      }`}
    >
      {children}
    </button>
  )
}

function Section({
  title,
  hint,
  children,
}: {
  title: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <section className="px-5 py-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="font-serif text-lg font-semibold text-foreground">{title}</h2>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </section>
  )
}

export function ProductDetail({ drink }: { drink: Drink }) {
  const [size, setSize] = useState(sizeOptions[0].id)
  const [sugar, setSugar] = useState('100%')
  const [ice, setIce] = useState('Bình thường')
  const [toppings, setToppings] = useState<string[]>([])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  function toggleTopping(id: string) {
    setToppings((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
    )
  }

  const sizeExtra = sizeOptions.find((s) => s.id === size)?.extra ?? 0
  const toppingExtra = toppings.reduce(
    (sum, id) => sum + (toppingOptions.find((t) => t.id === id)?.extra ?? 0),
    0,
  )
  const unitPrice = drink.price + sizeExtra + toppingExtra
  const total = unitPrice * qty

  function handleAdd() {
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-background">
      {/* Hero */}
      <div className="relative">
        <div className="aspect-square w-full overflow-hidden">
          <img
            src={drink.image || '/placeholder.svg'}
            alt={drink.name}
            className="size-full object-cover"
          />
        </div>
        <Link
          href="/menu"
          aria-label="Quay lại thực đơn"
          className="absolute left-5 top-5 flex size-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-md transition-colors hover:bg-background"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>
      </div>

      <main className="pb-32">
        {/* Info */}
        <div className="px-5 pb-1 pt-5">
          <span className="inline-block rounded-full bg-secondary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-accent">
            {drink.tag}
          </span>
          <div className="mt-2.5 flex items-start justify-between gap-4">
            <h1 className="font-serif text-2xl font-semibold leading-tight text-foreground text-balance">
              {drink.name}
            </h1>
            <span className="shrink-0 pt-1 text-lg font-semibold text-foreground">
              {formatVnd(drink.price)}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
            {drink.desc}
          </p>
        </div>

        <div className="mx-5 my-2 h-px bg-border" />

        {/* Size */}
        <Section title="Chọn size" hint="Bắt buộc">
          <div className="flex flex-wrap gap-2.5">
            {sizeOptions.map((s) => (
              <Chip key={s.id} selected={size === s.id} onClick={() => setSize(s.id)}>
                {s.label}
                {s.extra > 0 && (
                  <span className="ml-1 text-xs opacity-80">+{formatVnd(s.extra)}</span>
                )}
              </Chip>
            ))}
          </div>
        </Section>

        {/* Sugar */}
        <Section title="Mức đường">
          <div className="flex flex-wrap gap-2.5">
            {sugarOptions.map((opt) => (
              <Chip key={opt} selected={sugar === opt} onClick={() => setSugar(opt)}>
                {opt}
              </Chip>
            ))}
          </div>
        </Section>

        {/* Ice */}
        <Section title="Mức đá">
          <div className="flex flex-wrap gap-2.5">
            {iceOptions.map((opt) => (
              <Chip key={opt} selected={ice === opt} onClick={() => setIce(opt)}>
                {opt}
              </Chip>
            ))}
          </div>
        </Section>

        {/* Toppings */}
        <Section title="Thêm topping" hint="Chọn nhiều">
          <div className="flex flex-wrap gap-2.5">
            {toppingOptions.map((t) => (
              <Chip
                key={t.id}
                selected={toppings.includes(t.id)}
                onClick={() => toggleTopping(t.id)}
              >
                {t.label}
                <span className="ml-1 text-xs opacity-80">+{formatVnd(t.extra)}</span>
              </Chip>
            ))}
          </div>
        </Section>

        {/* Quantity */}
        <Section title="Số lượng">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Giảm số lượng"
              disabled={qty <= 1}
              className="flex size-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-40"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="w-6 text-center text-lg font-semibold text-foreground tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              aria-label="Tăng số lượng"
              className="flex size-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </Section>
      </main>

      {/* Sticky bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/90 backdrop-blur-md">
        <div className="mx-auto max-w-md px-5 pb-5 pt-3">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex w-full items-center justify-between rounded-full px-6 py-4 text-base font-semibold shadow-lg shadow-foreground/15 transition-all active:scale-[0.98] ${
              added
                ? 'bg-accent text-accent-foreground'
                : 'bg-primary text-primary-foreground'
            }`}
          >
            {added ? (
              <span className="flex w-full items-center justify-center gap-2">
                <Check className="size-5" aria-hidden="true" />
                Đã thêm vào giỏ
              </span>
            ) : (
              <>
                <span>Thêm vào giỏ</span>
                <span className="tabular-nums">{formatVnd(total)}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
