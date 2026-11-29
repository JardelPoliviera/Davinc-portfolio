import Image from 'next/image'
import { ImagePlus } from 'lucide-react'
import type { Img } from '@/lib/portfolio'
import { cn } from '@/lib/utils'

type Props = {
  image: Img
  alt?: string
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
}

/** Payload image in a sized box, with a placeholder when no photo is uploaded yet */
export function Photo({ image, alt, className = '', imgClassName = '', sizes = '100vw', priority }: Props) {
  return (
    // cn/twMerge lets callers override `relative` (e.g. `absolute inset-0` tiles) instead of both classes clashing
    <div className={cn('relative overflow-hidden bg-sand', className)}>
      {image ? (
        <Image
          src={image.url}
          alt={alt ?? image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn('object-cover', imgClassName)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-soft">
          <ImagePlus className="size-6" strokeWidth={1.5} />
          <span className="text-xs">Belum ada foto</span>
        </div>
      )}
    </div>
  )
}
