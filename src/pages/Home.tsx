import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Hero } from '../components/sections/Hero'
import { EscuelaProof } from '../components/sections/EscuelaProof'
import { OwnerWork } from '../components/sections/OwnerWork'
import { WhatChanges } from '../components/sections/WhatChanges'
import { PriceBlock } from '../components/sections/PriceBlock'
import { PieHomeSection } from '../components/sections/PieHomeSection'
import { HowItWorks } from '../components/sections/HowItWorks'
import { Founder } from '../components/sections/Founder'
import { FaqList, type FaqKey } from '../components/sections/FaqList'
import { AppsSection } from '../components/sections/AppsSection'
import { ContactBlock } from '../components/sections/ContactBlock'
import { PageTransition } from '../components/layout/PageTransition'

const HOME_FAQ: readonly FaqKey[] = ['cost', 'site', 'after', 'pay', 'platform']

export default function Home() {
  const { t } = useTranslation()
  useEffect(() => { document.title = t('home.documentTitle') }, [t])

  // The owner path comes first: proof, what changes, the price, how it works, then contact.
  // Pie Home has its own buyer, so it waits until the booking offer is complete.
  // The apps are for a different buyer, so they sit below the contact block.
  return (
    <PageTransition>
      <Hero />
      <EscuelaProof />
      <OwnerWork location="home" />
      <WhatChanges />
      <PriceBlock showFirstProperty={false} />
      <HowItWorks showFirstProperty />
      <PieHomeSection />
      <Founder />
      <FaqList title={t('home.faqTitle')} items={HOME_FAQ} />
      <ContactBlock />
      <AppsSection />
    </PageTransition>
  )
}
