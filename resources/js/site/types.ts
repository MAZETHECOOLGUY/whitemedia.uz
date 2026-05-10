export type Product = {
  id: number
  slug: string
  name: string
  tag: string | null
  tag_bg: string | null
  tag_color: string | null
  image: string | null
  description: string
  link_color: string | null
  sort: number
}

export type ProductDetail = Product & {
  long_description: string | null
  composition: { name: string; dose: string; note?: string }[] | null
  usage: string | null
  warnings: string | null
}

export type FaqItem = {
  id: number
  question: string
  answer: string
  sort: number
}

export type Review = {
  id: number
  initials: string
  name: string
  role: string | null
  city: string | null
  avatar_color: string
  stars: number
  content: string
  sort: number
}

export type HeroSlideApi = {
  id: number
  product_slug: string | null
  pill: string
  title_before: string | null
  highlight1: string | null
  middle: string | null
  highlight2: string | null
  title_after: string | null
  description: string
  image: string | null
  badges: { icon: string; strong: string; small: string }[] | null
  cta_label: string
  sort: number
}

export type Certificate = {
  id: number
  mark: string
  title: string
  subtitle: string | null
  file: string | null
  sort: number
}

export type VideoItem = {
  id: number
  tag: string
  title: string
  duration: string
  gradient_from: string
  gradient_to: string
  url: string | null
  sort: number
}

import type { PageProps } from '../types'

export type SharedProps = PageProps

export type HomePageProps = PageProps<{
  heroSlides: HeroSlideApi[]
  products: Product[]
  reviews: Review[]
  faqs: FaqItem[]
  videos: VideoItem[]
}>

export type ProductsPageProps = PageProps<{
  products: Product[]
  certificates: Certificate[]
}>

export type ProductDetailPageProps = PageProps<{
  product: ProductDetail
}>
