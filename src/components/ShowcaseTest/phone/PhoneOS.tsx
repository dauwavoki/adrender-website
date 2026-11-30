import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  BatteryFull,
  BookOpenText,
  CellSignalFull,
  ClockCounterClockwise,
  DotsThreeVertical,
  DownloadSimple,
  Devices,
  Globe,
  Gear,
  House,
  Image as ImageIcon,
  MagnifyingGlass,
  MapPin,
  Play,
  PlusSquare,
  Question,
  ArrowClockwise,
  Detective,
  ShareNetwork,
  SlidersHorizontal,
  Star,
  Translate,
  Trash,
  SquaresFour,
  Monitor,
  BookmarkSimple,
  Link as LinkIcon,
  Sliders,
} from '@phosphor-icons/react'
import type { SceneState } from '../engine/story'
import { cx } from '../../site/cx'
import { PhoneApp } from './PhoneApp'

/**
 * The phone itself, for tutorials that show getting the app onto a phone:
 * the camera scanning the QR code, the Home Screen, Android Chrome (with its ⋮ menu and Install box),
 * and the installed app opening without an address bar.
 * Everything is drawn here. The Google apps are plain stand-in icons, not their logos.
 */

function StatusBar({ tone }: { tone: 'light' | 'dark' }) {
  return (
    <div className={cx('scv2-os-status', tone === 'dark' && 'is-dark')} data-sc="sc-os-status">
      <span className="scv2-os-time">9:41</span>
      <span className="scv2-os-sys">
        <CellSignalFull size={15} weight="fill" />
        <BatteryFull size={17} weight="fill" />
      </span>
    </div>
  )
}

function DockIcon({ name, sc, children }: { name: string; sc?: string; children: ReactNode }) {
  return (
    <span className="scv2-os-app" data-sc={sc}>
      <span className="scv2-os-app-ic">{children}</span>
      <span className="scv2-os-app-name">{name}</span>
    </span>
  )
}

/** Clean gradient Home Screen. Only Chrome and a few Google apps in the bottom row, plus AdRender once it is installed. */
function Launcher({ state }: { state: SceneState }) {
  const icon = state.os?.icon ?? 0
  return (
    <div className="scv2-os-layer scv2-os-launcher" key="launcher">
      <StatusBar tone="dark" />
      {icon > 0 ? (
        <span className={cx('scv2-os-app scv2-os-new', icon === 1 && 'is-pop')} data-sc="sc-os-icon">
          <span className="scv2-os-ring" aria-hidden />
          <span className="scv2-os-ring is-late" aria-hidden />
          <span className="scv2-os-app-ic is-adrender">
            <img src="/brand/app-icon/maskable-192.png" alt="" width={62} height={62} />
          </span>
          <span className="scv2-os-app-name">AdRender</span>
        </span>
      ) : null}
      <div className="scv2-os-dock">
        <DockIcon name="Chrome" sc="sc-os-chrome">
          <Globe size={32} weight="bold" />
        </DockIcon>
        <DockIcon name="Maps">
          <MapPin size={30} weight="fill" />
        </DockIcon>
        <DockIcon name="Play Store">
          <Play size={28} weight="fill" />
        </DockIcon>
        <DockIcon name="Photos">
          <ImageIcon size={30} weight="fill" />
        </DockIcon>
      </div>
    </div>
  )
}

/** Phone camera looking at the QR code, then locked on with a link to tap. */
function CameraView({ state }: { state: SceneState }) {
  const lock = state.os?.lock ?? 0
  return (
    <div className="scv2-os-layer scv2-os-camera" key="camera">
      <StatusBar tone="light" />
      <div className="scv2-os-view">
        <div className={cx('scv2-os-scan', lock === 1 && 'is-lock')}>
          <i className="is-tl" />
          <i className="is-tr" />
          <i className="is-bl" />
          <i className="is-br" />
          <div className="scv2-os-qr">
            <img src="/brand/qr/app-adrender-qr.svg" alt="" width={206} height={206} />
          </div>
        </div>
      </div>
      <div className="scv2-os-modes" aria-hidden>
        <span>Video</span>
        <b>Photo</b>
        <span>More</span>
      </div>
      {lock === 1 ? (
        <span className="scv2-os-chip" data-sc="sc-os-chip" key="chip">
          <LinkIcon size={18} weight="bold" />
          <span>
            <b>app.adrender.app</b>
            <small>Tap to open in Chrome</small>
          </span>
        </span>
      ) : null}
    </div>
  )
}

const MENU_ROWS: ({ id?: string; icon: ReactNode; label: string; check?: boolean } | 'line')[] = [
  { icon: <PlusSquare size={22} />, label: 'New tab' },
  { icon: <Detective size={22} />, label: 'New Incognito tab' },
  { icon: <SquaresFour size={22} />, label: 'Add tab to new group' },
  'line',
  { icon: <ClockCounterClockwise size={22} />, label: 'History' },
  { icon: <Trash size={22} />, label: 'Delete browsing data' },
  { icon: <Sliders size={22} />, label: 'Site controls' },
  'line',
  { icon: <DownloadSimple size={22} />, label: 'Downloads' },
  { icon: <Star size={22} weight="fill" />, label: 'Bookmarks' },
  { icon: <Devices size={22} />, label: 'Recent tabs' },
  'line',
  { icon: <ShareNetwork size={22} />, label: 'Share…' },
  { icon: <MagnifyingGlass size={22} />, label: 'Find in page' },
  { icon: <Translate size={22} />, label: 'Translate…' },
  { icon: <BookOpenText size={22} />, label: 'Show Reading mode' },
  { id: 'sc-os-install', icon: <DownloadSimple size={22} />, label: 'Install and create shortcut' },
  { icon: <Monitor size={22} />, label: 'Desktop site', check: true },
  'line',
  { icon: <Gear size={22} />, label: 'Settings' },
  { icon: <Question size={22} />, label: 'Help & feedback' },
]

function ChromeMenu({ stage }: { stage: 1 | 2 }) {
  return (
    <div className="scv2-os-menu" key="menu">
      <div className={cx('scv2-os-menu-in', stage === 2 && 'is-scrolled')} data-sc-xform="">
        <div className="scv2-os-menu-top">
          <span className="is-off"><ArrowLeft size={20} /></span>
          <span className="is-off"><ArrowRight size={20} /></span>
          <span><BookmarkSimple size={20} /></span>
          <span><DownloadSimple size={20} weight="bold" /></span>
          <span><ArrowClockwise size={20} /></span>
        </div>
        {MENU_ROWS.map((row, i) =>
          row === 'line' ? (
            <hr key={i} />
          ) : (
            <div key={row.label} className="scv2-os-menu-row" data-sc={row.id}>
              {row.icon}
              <span>{row.label}</span>
              {row.check ? <i className="scv2-os-box" /> : null}
            </div>
          ),
        )}
      </div>
    </div>
  )
}

function InstallPrompt() {
  return (
    <div className="scv2-os-prompt-wrap" key="prompt">
      <div className="scv2-os-prompt">
        <p className="scv2-os-prompt-title">Install app</p>
        <div className="scv2-os-prompt-app">
          <img src="/brand/app-icon/app-icon-192.png" alt="" width={44} height={44} />
          <span>
            <b>AdRender</b>
            <small>app.adrender.app</small>
          </span>
        </div>
        <div className="scv2-os-prompt-btns">
          <span>Cancel</span>
          <span className="is-main" data-sc="sc-os-prompt-install">Install</span>
        </div>
      </div>
    </div>
  )
}

function ChromeView({ state }: { state: SceneState }) {
  const os = state.os!
  const typing = state.urlFocus
  const loaded = os.page === 'app'
  const shown = typing ? state.url : loaded ? 'app.adrender.app/app/home' : ''
  return (
    <div className="scv2-os-layer scv2-os-chrome" key="chrome">
      <StatusBar tone="dark" />
      <div className="scv2-os-bar">
        {typing ? null : <House size={24} />}
        <span className={cx('scv2-os-url', typing && 'is-focus')} data-sc="sc-os-url">
          {typing ? <MagnifyingGlass size={16} /> : <SlidersHorizontal size={16} />}
          <span className="scv2-os-url-text">
            {shown || <em>Search or type web address</em>}
            {typing ? <i className="scv2-os-caret" /> : null}
          </span>
        </span>
        {typing ? null : (
          <>
            <span className="scv2-os-tabs"><b>1</b></span>
            <span className="scv2-os-dots" data-sc="sc-os-menu-btn"><DotsThreeVertical size={24} weight="bold" /></span>
          </>
        )}
      </div>
      <div className="scv2-os-page">
        {loaded ? (
          <PhoneApp state={state} />
        ) : (
          <div className="scv2-os-ntp" />
        )}
      </div>
      {typing && state.url ? (
        <div className="scv2-os-suggest">
          <div className="scv2-os-suggest-row" data-sc="sc-os-suggest">
            <Globe size={20} />
            <span>
              <b>{state.url}</b>
            </span>
            <ArrowRight size={18} />
          </div>
        </div>
      ) : null}
      {os.menu > 0 ? <ChromeMenu stage={os.menu as 1 | 2} /> : null}
      {os.prompt ? <InstallPrompt /> : null}
    </div>
  )
}

/** The installed app: a short splash, then the app with no address bar. */
function InstalledApp({ state }: { state: SceneState }) {
  const splash = state.os?.splash
  return (
    <div className="scv2-os-layer scv2-os-pwa" key="app">
      <div className="scv2-os-app-body" data-sc="sc-os-app">
        <PhoneApp state={state} />
      </div>
      <StatusBar tone="dark" />
      <div className={cx('scv2-os-splash', splash && 'is-on')} aria-hidden>
        <span>
          <img src="/brand/app-icon/maskable-192.png" alt="" width={104} height={104} />
        </span>
      </div>
    </div>
  )
}

/** What fills the phone's screen. Drawn at 390 × 844. */
export function PhoneOS({ state }: { state: SceneState }) {
  const at = state.os?.at ?? 'launcher'
  return (
    <div className="scv2-os">
      {at === 'camera' ? <CameraView state={state} /> : null}
      {at === 'launcher' ? <Launcher state={state} /> : null}
      {at === 'chrome' ? <ChromeView state={state} /> : null}
      {at === 'app' ? <InstalledApp state={state} /> : null}
      <i className={cx('scv2-os-pill', (at === 'chrome' || at === 'app') && 'is-dark')} aria-hidden />
    </div>
  )
}

/** Desktop view: a full phone sliding over the QR code. The computer behind it blurs once Chrome opens. */
export function PhoneStage({ state }: { state: SceneState }) {
  const stage = state.os?.stage ?? 0
  // Mount first, then slide in on the next tick, so the phone arrives instead of popping.
  const [shown, setShown] = useState(stage > 0)
  useEffect(() => {
    const id = window.setTimeout(() => setShown(stage > 0), 30)
    return () => window.clearTimeout(id)
  }, [stage])
  if (!state.os || stage === 0) return null
  return (
    <>
      <div className={cx('scv2-blur', stage === 2 && 'is-on')} aria-hidden />
      <div className={cx('scv2-device', shown && 'is-on')} data-sc-xform="" data-sc="sc-device">
        <i className="scv2-device-btn is-a" />
        <i className="scv2-device-btn is-b" />
        <i className="scv2-device-btn is-c" />
        <div className="scv2-device-screen">
          <PhoneOS state={state} />
          <i className="scv2-device-cam" aria-hidden />
        </div>
      </div>
    </>
  )
}
