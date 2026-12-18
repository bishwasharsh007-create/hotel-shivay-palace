import type { ReactElement } from 'react'
import { hotelData } from '@/data/hotel'
import { HeaderShell } from '@/components/HeaderShell'

export const Header = (): ReactElement => {
  return (
    <HeaderShell
      brandName={hotelData.name}
      logoPath={hotelData.logoPath}
      navItems={hotelData.navItems}
      phoneDisplay={hotelData.phoneDisplay}
      phoneHref={hotelData.phoneHref}
      social={hotelData.social}
      otaLinks={hotelData.otaLinks}
    />
  )
}
