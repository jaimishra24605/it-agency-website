import type { CSSProperties } from 'react'

type Artwork = 'weave' | 'layers' | 'pages'

export default function StudioArtwork({ shape }: { shape: Artwork }) {
  const count = { weave: 27, layers: 6, pages: 15 }[shape]
  return (
    <div className={`studio-art art-${shape}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <i key={index} style={{ '--i': index } as CSSProperties} />
      ))}
    </div>
  )
}
