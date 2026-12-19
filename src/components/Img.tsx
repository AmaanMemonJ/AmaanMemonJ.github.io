import type { ImgHTMLAttributes } from 'react'
import type { Photo } from '../data/portfolio'

type Props = { photo: Photo; priority?: boolean } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'width' | 'height'>

/** Image with real dimensions (no layout shift) and lazy loading below the fold. */
export function Img({ photo, priority, decoding = 'async', ...rest }: Props) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={decoding}
      {...rest}
    />
  )
}
