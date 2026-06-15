'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const slides = [
  {
    src: '/images/space-1.png',
    alt: 'Không gian quán Nâu ngập nắng với bàn gỗ và cây xanh',
  },
  {
    src: '/images/space-2.png',
    alt: 'Góc pha chế với barista đang làm cà phê pour-over',
  },
  {
    src: '/images/space-3.png',
    alt: 'Khu vực ngồi ấm cúng với đệm vải lanh và sách',
  },
]

export function HeroSlider() {
  const [index, setIndex] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 4500)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [])

  return (
    <section className="px-5 pt-5">
      <div className="relative overflow-hidden rounded-[28px]">
        <div className="relative aspect-[4/5] w-full">
          {slides.map((slide, i) => (
            <img
              key={slide.src}
              src={slide.src || '/placeholder.svg'}
              alt={slide.alt}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
                i === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* gradient for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/5 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-background/80">
              Welcome to Nâu
            </p>
            <h1 className="mt-2 text-balance font-serif text-3xl font-semibold leading-tight text-background">
              Một góc chậm lại giữa phố
            </h1>
          </div>

          {/* dots */}
          <div className="absolute right-5 top-5 flex gap-1.5">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Xem ảnh ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-background' : 'w-1.5 bg-background/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
