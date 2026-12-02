import { useTranslation } from 'react-i18next'
import { Button } from './Button'
import { WhatsAppIcon } from './WhatsAppIcon'
import { useWhatsAppHref } from '../../hooks/useWhatsAppHref'

interface WhatsAppButtonProps {
  location: string
  variant?: 'primary' | 'secondary'
  size?: 'md' | 'lg'
}

export function WhatsAppButton({ location, variant = 'secondary', size = 'lg' }: WhatsAppButtonProps) {
  const { t } = useTranslation()
  const href = useWhatsAppHref()
  return (
    <Button variant={variant} size={size} href={href} umamiEvent="cta-whatsapp" umamiData={{ location }}>
      <WhatsAppIcon size={18} />
      {t('hero.ctaWhatsapp')}
    </Button>
  )
}
