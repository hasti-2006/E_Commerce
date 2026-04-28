export interface Product {
  _id: string
  name: string
  price: number
  category: string
  tag?: 'New' | 'Bestseller' | 'Limited' | ''
  color: string
  sizes: string[]
  description: string
  care: string
  img: string
  imgs: string[]
  stock: number
  createdAt: string
}
