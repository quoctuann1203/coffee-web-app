import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/cafe/product-detail'
import { drinks, getDrink } from '@/components/cafe/data'

export function generateStaticParams() {
  return drinks.map((d) => ({ id: d.id }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const drink = getDrink(id)

  if (!drink) {
    notFound()
  }

  return <ProductDetail drink={drink} />
}
