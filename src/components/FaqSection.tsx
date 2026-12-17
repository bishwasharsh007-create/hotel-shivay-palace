import type { ReactElement } from 'react'
import type { FaqItem } from '@/data/hotel'

export interface FaqSectionProps {
  kicker?: string
  title: string
  faqs: readonly FaqItem[]
  backgroundClassName?: string
}

export const FaqSection = ({
  kicker = 'Frequently Asked Questions',
  title,
  faqs,
  backgroundClassName = 'bg-surface',
}: FaqSectionProps): ReactElement => {
  return (
    <section className={`py-section-sm md:py-section-lg px-5 md:px-6 ${backgroundClassName}`}>
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col gap-2 text-center">
          <span className="font-label text-label-md text-pine uppercase tracking-widest">
            {kicker}
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-primary text-balance">
            {title}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="bg-surface-elevated rounded-xl p-6 border border-outline"
            >
              <h3 className="font-headline text-title-lg text-primary mb-2">
                {faq.question}
              </h3>
              <p className="font-body text-body-md text-muted leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
