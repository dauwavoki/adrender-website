/** The affiliate pitch video: wide on desktop, tall on phones. Sound on; the visitor presses play. */
export function PitchVideo() {
  return (
    <div className="pp-video">
      <video
        className="pp-video-wide"
        controls
        playsInline
        preload="none"
        poster="/affiliates/pitch-poster-desktop.webp"
        aria-label="AdRender affiliate program video"
      >
        <source src="/affiliates/pitch-desktop.mp4" type="video/mp4" />
      </video>
      <video
        className="pp-video-tall"
        controls
        playsInline
        preload="none"
        poster="/affiliates/pitch-poster-phone.webp"
        aria-label="AdRender affiliate program video"
      >
        <source src="/affiliates/pitch-phone.mp4" type="video/mp4" />
      </video>
    </div>
  )
}
