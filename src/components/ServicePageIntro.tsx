import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import { brand } from '@/lib/brand'

interface ServicePageIntroProps {
  title: string
  description: string
  children?: ReactNode
}

export default function ServicePageIntro({
  title,
  description,
  children,
}: ServicePageIntroProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const previousTitle = document.title
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = descriptionTag?.content

    document.title = `${title} | ${brand.name}`
    if (descriptionTag) descriptionTag.content = description

    window.scrollTo({ top: 0, behavior: 'instant' })
    headingRef.current?.focus({ preventScroll: true })

    return () => {
      document.title = previousTitle
      if (descriptionTag && previousDescription !== undefined) {
        descriptionTag.content = previousDescription
      }
    }
  }, [title, description, pathname])

  return (
    <Section as="div" background="primary">
      <header className="space-y-6">
        <SectionHeading as="h1" title={title} description={description} headingRef={headingRef} />
        {children}
      </header>
    </Section>
  )
}
