import { cn } from '../../utils/cn'
import { PhoneFrame } from './DeviceFrame'
import { phoneShot, wallShot } from '../../data/pieHomeShots'

interface ShotProps {
  /** Screenshot name in public/images/projects/pie-home, without the wall- or phone- prefix. */
  name: string
  alt: string
  /** Above-the-fold image: load eagerly with high fetch priority. */
  priority?: boolean
  sizes: string
  className?: string
}

const loadingProps = (priority: boolean) => ({
  loading: priority ? ('eager' as const) : ('lazy' as const),
  fetchPriority: priority ? ('high' as const) : ('auto' as const),
  decoding: 'async' as const,
})

// The 7 inch wall screen: a plain dark bezel in both themes, like the device itself.
export function WallScreen({ name, alt, priority = false, sizes, className }: ShotProps) {
  return (
    <div className={cn('rounded-xl border border-border bg-[#16181a] p-1.5 sm:rounded-2xl sm:p-2.5', className)}>
      <img {...wallShot(name)} sizes={sizes} alt={alt} {...loadingProps(priority)} className="block h-auto w-full rounded-md sm:rounded-lg" />
    </div>
  )
}

export function PhoneScreen({ name, alt, priority = false, sizes, className }: ShotProps) {
  return (
    <PhoneFrame className={className}>
      <img {...phoneShot(name)} sizes={sizes} alt={alt} {...loadingProps(priority)} className="block h-auto w-full" />
    </PhoneFrame>
  )
}

interface PieHomeVisualProps {
  wallAlt: string
  phoneAlt: string
  priority?: boolean
  className?: string
}

// The wall screen with the phone in front of its lower right corner, showing the same house.
export function PieHomeVisual({ wallAlt, phoneAlt, priority = false, className }: PieHomeVisualProps) {
  return (
    <div className={cn('relative pb-[14%] pr-[9%]', className)}>
      <WallScreen name="home" alt={wallAlt} priority={priority} sizes="(min-width: 1248px) 600px, (min-width: 1024px) 50vw, 92vw" />
      {/* A tighter frame than PhoneScreen: the phone is only about 80px wide on a small screen. */}
      <div className="absolute bottom-0 right-0 w-[25%] rounded-[0.8rem] border border-border bg-bg-secondary p-[3px] sm:rounded-[1.5rem] sm:p-1.5">
        <img
          {...phoneShot('home')}
          sizes="(min-width: 1024px) 150px, 24vw"
          alt={phoneAlt}
          {...loadingProps(priority)}
          className="block h-auto w-full rounded-[0.6rem] sm:rounded-[1.15rem]"
        />
      </div>
    </div>
  )
}
