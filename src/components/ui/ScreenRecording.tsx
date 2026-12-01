import { useTranslation } from 'react-i18next'
import { PhoneFrame, BrowserFrame } from './DeviceFrame'
import type { ProjectVideo } from '../../types'

interface ScreenRecordingProps {
  video: ProjectVideo
  title: string
  platform: 'mobile' | 'web'
}

// A screen recording of the real product in the same frame the screenshots use. It never
// plays by itself: the visitor sees the poster and presses play. Width, height and the
// aspect ratio come from the file, so the page holds the space before anything loads, and
// the frame width caps how tall a portrait recording gets on a wide screen.
export function ScreenRecording({ video, title, platform }: ScreenRecordingProps) {
  const { t } = useTranslation()
  const label = t('caseStudy.recordingAria', { title })
  const Frame = platform === 'mobile' ? PhoneFrame : BrowserFrame

  return (
    <figure className="flex flex-col items-center gap-3">
      <div className={platform === 'mobile' ? 'w-[240px] sm:w-[280px] md:w-[320px]' : 'w-full max-w-[640px]'}>
        <Frame>
          <video
            className="block h-auto w-full bg-bg-tertiary"
            style={{ aspectRatio: `${video.width} / ${video.height}` }}
            src={video.src}
            poster={video.poster}
            width={video.width}
            height={video.height}
            controls
            playsInline
            muted
            preload="metadata"
            aria-label={label}
            title={label}
          />
        </Frame>
      </div>
      <figcaption className="text-center text-sm text-text-tertiary">
        {t('caseStudy.recordingLabel', { seconds: video.seconds })}
        {video.simulated && <span className="block">{t('caseStudy.recordingSimulated')}</span>}
        {video.demoData && <span className="block">{t('caseStudy.recordingDemoData')}</span>}
        {video.simulator && <span className="block">{t('caseStudy.recordingSimulator')}</span>}
        {video.replay && <span className="block">{t('caseStudy.recordingReplay')}</span>}
        {video.shortened && <span className="block">{t('caseStudy.recordingShortened')}</span>}
        {video.hardCuts && <span className="block">{t('caseStudy.recordingHardCuts')}</span>}
      </figcaption>
    </figure>
  )
}
