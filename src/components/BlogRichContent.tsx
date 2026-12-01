import { createElement } from 'react'
import type { ReactNode } from 'react'
import type { BlogContentBlock } from '@/types'

const styles: Partial<Record<Extract<BlogContentBlock, { type: 'element' }>['tag'], string>> = {
  h2: 'text-2xl font-bold text-brand-text',
  h3: 'text-xl font-bold text-brand-text',
  ul: 'list-disc space-y-2 pl-6',
  ol: 'list-decimal space-y-2 pl-6',
  blockquote: 'border-l-2 border-brand-accent pl-4',
  pre: 'overflow-x-auto rounded-lg border border-brand-border p-4',
  figcaption: 'mt-2 text-sm',
}

function render(block: BlogContentBlock, key: number): ReactNode {
  switch (block.type) {
    case 'text':
      return block.text
    case 'link':
      return <a key={key} href={block.href} className="text-brand-accent underline">{block.children.map(render)}</a>
    case 'image':
      return <img key={key} src={block.src} alt={block.alt} width={block.width} height={block.height}
        loading="lazy" decoding="async" className="h-auto max-w-full rounded-lg" />
    case 'element':
      return createElement(block.tag, { key, className: styles[block.tag] },
        block.tag === 'br' || block.tag === 'hr' ? undefined : block.children.map(render))
  }
}

export default function BlogRichContent({ blocks }: { blocks: BlogContentBlock[] }) {
  return blocks.length ? blocks.map(render) : <p>Article content is currently unavailable.</p>
}
