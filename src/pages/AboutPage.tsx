import Button from '@/components/Button'
import PageIntro from '@/components/PageIntro'
import Section from '@/components/Section'
import StudioArtwork from '@/components/StudioArtwork'
import { aboutMission, aboutSectionContent } from '@/data/about'
import { processSectionContent } from '@/data/process'
import { trustSectionContent } from '@/data/trust'
import { useSite } from '@/hooks/useCms'

export default function AboutPage() {
  const { aboutDescription } = useSite()
  return (
    <div className="studio-page studio-about">
      <PageIntro title="About" description={aboutDescription} headline={<>Inside the <em>studio.</em></>}
        visual={<StudioArtwork shape="weave" />}>
        <Button to="/services" variant="outline">Explore our capabilities</Button>
      </PageIntro>
      <Section spacing="compact" background="light" className="studio-paper">
        <div className="studio-columns">
          <div>
            <p className="studio-label">Our mission</p>
            <h2 className="studio-statement">Digital products your team can build on.</h2>
            <p className="studio-body">{aboutMission}</p>
          </div>
          <dl className="principles">
            {aboutSectionContent.pillars.map((pillar) => (
              <div key={pillar.id}><dt>{pillar.title}</dt><dd>{pillar.description}</dd></div>
            ))}
          </dl>
        </div>
      </Section>
      <Section spacing="compact" aria-labelledby="process-title">
        <h2 id="process-title" className="studio-statement">From first conversation to handover.</h2>
        <ol className="studio-timeline">
          {processSectionContent.steps.map((step) => (
            <li key={step.id}><span>{step.step}</span><h3>{step.title}</h3><p>{step.description}</p></li>
          ))}
        </ol>
        <div className="studio-close"><p>{trustSectionContent.description}</p>
          <Button to="/contact">Discuss your project</Button>
        </div>
      </Section>
    </div>
  )
}
