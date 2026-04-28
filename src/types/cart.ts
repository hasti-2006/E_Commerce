import type { Product } from './product'

export interface CartItem extends Product {
  size: string
  qty: number
}
