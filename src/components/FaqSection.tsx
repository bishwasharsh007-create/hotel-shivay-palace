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
  backgroundClassName = 'bg-white',
}: FaqSectionProps): ReactElement => {
  return (
    <section className={`section-padding ${backgroundClassName}`}>
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-accent-600 font-semibold tracking-wider uppercase mb-3">
            {kicker}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900">
            {title}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
            >
              <h3 className="font-serif text-lg font-bold text-gray-900 mb-2">
                {faq.question}
              </h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
