import { cn } from '@/utils/cn'

type Variant = 'primary' | 'outline' | 'ghost'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: Variant
  disabled?: boolean
  fullWidth?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-ink text-white border-ink hover:bg-[#333] active:bg-[#222]',
  outline:
    'bg-transparent text-ink border-ink hover:bg-ink hover:text-white',
  ghost:
    'bg-transparent text-muted border-border hover:border-ink hover:text-ink',
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  fullWidth = false,
  type = 'button',
  className,
}) => {
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center',
        'border px-7 py-[13px]',
        'text-[11px] font-normal tracking-[0.15em] uppercase font-sans',
        'transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant],
        fullWidth && 'w-full',
        className
      )}
    >
      {children}
    </button>
  )
}
