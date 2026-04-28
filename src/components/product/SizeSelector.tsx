import { cn } from '@/utils/cn'

interface SizeSelectorProps {
  sizes: string[]
  selected: string | null
  onSelect: (size: string) => void
  error?: boolean
  onSizeGuideClick?: () => void
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  selected,
  onSelect,
  error = false,
  onSizeGuideClick,
}) => {
  return (
    <div>
      {/* Label row */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-[11px] tracking-[0.12em] uppercase">Size</span>
        {onSizeGuideClick && (
          <button
            onClick={onSizeGuideClick}
            className="bg-transparent border-none cursor-pointer text-[11px] text-muted underline tracking-[0.08em] hover:text-ink transition-colors font-sans"
          >
            Size Guide
          </button>
        )}
      </div>

      {/* Size buttons */}
      <div className="flex gap-2 flex-wrap">
        {sizes.map((sz) => (
          <button
            key={sz}
            onClick={() => onSelect(sz)}
            className={cn(
              'w-[52px] h-[52px] border text-[12px] tracking-[0.05em] cursor-pointer',
              'transition-all duration-150 font-sans',
              selected === sz
                ? 'border-ink bg-ink text-white'
                : 'border-border bg-transparent text-ink hover:border-ink'
            )}
          >
            {sz}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-[12px] text-red-600 mt-2">Please select a size</p>
      )}
    </div>
  )
}
