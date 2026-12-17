import Link from 'next/link'
import type { ReactElement, ReactNode } from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { hotelData } from '@/data/hotel'
import { buildPolicyPageSchema } from '@/lib/schema'

export interface PolicyPageLayoutProps {
  title: string
  path: string
  description: string
  children: ReactNode
}

export const PolicyPageLayout = ({
  title,
  path,
  description,
  children,
}: PolicyPageLayoutProps): ReactElement => {
  const schema = buildPolicyPageSchema(title, path, description)

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <JsonLd data={schema} />
      <Header />

      <main className="flex-1">
        <section className="bg-primary-900 text-white pt-28 pb-14 px-4 md:px-8">
          <div className="container-custom max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70 mb-4">
              <Link href="/" className="hover:text-accent-400 transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">{title}</span>
            </nav>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">
              {title}
            </h1>
            <p className="text-white/80">
              Last updated: {hotelData.policies.lastUpdated}
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom max-w-4xl space-y-8 text-gray-700 leading-relaxed">
            {children}

            <div className="bg-accent-50 border border-accent-200 rounded-2xl p-6 mt-10">
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-3">
                Questions About This Policy?
              </h2>
              <p className="text-gray-700 mb-4">
                Reach out to {hotelData.name} at {hotelData.address.full}.
              </p>
              <div className="flex flex-wrap gap-6 text-sm font-semibold">
                <a
                  href={hotelData.phoneHref}
                  className="text-primary-800 hover:text-accent-600 transition-colors"
                >
                  Call {hotelData.phoneDisplay}
                </a>
                <a
                  href={hotelData.emailHref}
                  className="text-primary-800 hover:text-accent-600 transition-colors"
                >
                  {hotelData.email}
                </a>
                <Link
                  href="/contact"
                  className="text-primary-800 hover:text-accent-600 transition-colors"
                >
                  Contact Page &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
