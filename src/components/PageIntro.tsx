import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import { brand } from '@/lib/brand'

import '@/styles/studio.css'

interface PageIntroProps {
  title: string
  description: string
  headline?: ReactNode
  visual?: ReactNode
  children?: ReactNode
}

export default function PageIntro({
  title,
  description,
  headline,
  visual,
  children,
}: PageIntroProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const previousTitle = document.title
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = descriptionTag?.content

    document.title = `${title} | ${brand.name}`
    if (descriptionTag) descriptionTag.content = description

    return () => {
      document.title = previousTitle
      if (descriptionTag && previousDescription !== undefined) {
        descriptionTag.content = previousDescription
      }
    }
  }, [title, description, pathname])

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    headingRef.current?.focus({ preventScroll: true })
  }, [pathname])

  if (headline) {
    return (
      <Section as="div" spacing="none" className="studio-mast-wrap">
        <header className="studio-mast">
          <div>
            <p className="studio-label">{title}</p>
            <h1 ref={headingRef} tabIndex={-1}>{headline}</h1>
            <p>{description}</p>
            {children}
          </div>
          {visual}
        </header>
      </Section>
    )
  }

  return (
    <Section as="div" background="primary">
      <header className="space-y-6">
        <SectionHeading as="h1" title={title} description={description} headingRef={headingRef} />
        {children}
      </header>
    </Section>
  )
}
