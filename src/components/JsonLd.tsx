import type { ReactElement } from 'react'

export interface JsonLdProps {
  data: object
}

export const JsonLd = ({ data }: JsonLdProps): ReactElement => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
