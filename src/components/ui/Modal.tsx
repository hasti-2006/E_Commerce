import { useEffect } from 'react'
import { cn } from '@/utils/cn'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  maxWidth?: string
  className?: string
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-xl',
  className,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-ink/40 z-[299] animate-fade-in"
      />
      {/* Panel */}
      <div
        className={cn(
          'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
          'bg-cream border border-border z-[300]',
          'w-[95%] p-6 md:p-10 animate-fade-up',
          maxWidth,
          className
        )}
      >
        {title && (
          <div className="flex justify-between items-center mb-5 md:mb-7">
            <h3 className="font-serif text-[22px] md:text-[26px]">{title}</h3>
            <button
              onClick={onClose}
              className="bg-transparent border-none cursor-pointer text-xl text-muted hover:text-ink transition-colors leading-none"
            >
              ×
            </button>
          </div>
        )}
        {children}
      </div>
    </>
  )
}
