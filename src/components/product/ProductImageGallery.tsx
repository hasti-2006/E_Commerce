import { useState } from 'react'
import { cn } from '@/utils/cn'

interface ProductImageGalleryProps {
  imgs: string[]
  name: string
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({ imgs, name }) => {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <div>
      {/* Main image */}
      <div
        className="img-hover overflow-hidden mb-3"
        style={{ aspectRatio: '3/4' }}
      >
        <img
          src={imgs[activeIdx] ?? imgs[0]}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {imgs.length > 1 && (
        <div className="flex gap-2">
          {imgs.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={cn(
                'w-[72px] h-[90px] overflow-hidden border transition-colors duration-200 cursor-pointer bg-transparent p-0',
                activeIdx === i ? 'border-ink' : 'border-border hover:border-muted'
              )}
            >
              <img
                src={img}
                alt={`${name} view ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
