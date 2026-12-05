/**
 * A coded motion video (public/ads/<name>) shown in a frame: wide on desktop, tall on phones.
 * It plays on its own; the player bar has play/pause, restart and a sound button.
 */
export function MotionVideo({ src, title }: { src: string; title: string }) {
  return (
    <div className="pp-video">
      <iframe
        className="pp-video-wide pp-motion"
        src={`${src}?controls=1`}
        title={title}
        loading="lazy"
        allow="autoplay"
      />
      <iframe
        className="pp-video-tall pp-motion"
        src={`${src}?view=phone&controls=1`}
        title={title}
        loading="lazy"
        allow="autoplay"
      />
    </div>
  )
}
