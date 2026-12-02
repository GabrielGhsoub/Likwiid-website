import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SOCIAL } from '../utils/constants'

/**
 * The WhatsApp link with a first line already typed, in the visitor's language. It names the
 * page they were reading, so the owner does not start from an empty chat with an unknown
 * number and Gabriel sees which page the message came from. Nothing personal goes in the URL.
 */
export function useWhatsAppHref(): string {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const page = `likwiid.com${pathname.replace(/\/+$/, '')}`
  return `${SOCIAL.whatsapp}?text=${encodeURIComponent(t('whatsapp.prefill', { page }))}`
}
