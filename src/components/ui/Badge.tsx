import type { Product } from '@/types/product'
import { cn } from '@/utils/cn'

interface BadgeProps {
  tag: Product['tag']
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({ tag, className }) => {
  if (!tag) return null

  return (
    <span
      className={cn(
        'inline-block text-[9px] font-normal tracking-[0.12em] uppercase',
        'px-2 py-[3px] border border-border text-muted font-sans',
        className
      )}
    >
      {tag}
    </span>
  )
}
