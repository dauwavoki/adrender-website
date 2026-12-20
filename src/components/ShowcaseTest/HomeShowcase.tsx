import { Player } from './engine/Player'
import { DESKTOP_APP, PHONE_APP, usePhoneWidth, useWarmStills } from './engine/hooks'
import type { SceneState } from './engine/story'
import { DesktopApp } from './desktop/DesktopApp'
import { PhoneApp } from './phone/PhoneApp'
import { FULLWALK_1, FULLWALK_CAPTIONS } from './stories/fullwalk'
import { FULLWALK_PHONE } from './stories/fullwalkPhone'
import '../Showcase/Showcase.css'
import './v2.css'

const desktopApp = (state: SceneState) => <DesktopApp state={state} />
const phoneApp = (state: SceneState) => <PhoneApp state={state} />

const LABEL =
  'AdRender walkthrough: create a brand from a website, add templates in the cockpit, render, and open the finished image and video ads.'

/**
 * Homepage hero: the Quick Walkthrough on desktop (same story as the /tutorials Quick Walkthrough),
 * its phone version on phones. No controls.
 */
export function HomeShowcase() {
  const phone = usePhoneWidth()
  useWarmStills()
  return (
    <div className="sc-v2 sc-home-v2">
      {phone ? (
        <Player
          key="phone"
          story={FULLWALK_PHONE}
          app={PHONE_APP}
          renderApp={phoneApp}
          captions={FULLWALK_CAPTIONS}
          touch
          ariaLabel={LABEL}
          className="is-phone is-look-a"
        />
      ) : (
        <Player
          key="desktop"
          story={FULLWALK_1}
          app={DESKTOP_APP}
          renderApp={desktopApp}
          captions={FULLWALK_CAPTIONS}
          ariaLabel={LABEL}
          className="is-look-a"
        />
      )}
    </div>
  )
}
