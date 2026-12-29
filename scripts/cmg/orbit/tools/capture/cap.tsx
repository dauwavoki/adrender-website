/* eslint-disable */
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import './index.css'
import './components/Showcase/Showcase.css'
import './components/ShowcaseTest/v2.css'
import { DesktopApp } from './components/ShowcaseTest/desktop/DesktopApp'
import { INITIAL, type SceneState } from './components/ShowcaseTest/engine/story'
const w = window as unknown as Record<string, unknown>
function Cap() {
  const [st, set] = useState<SceneState>({ ...INITIAL, screen: 'browse', route: 'browse' } as SceneState)
  w.set = (p: Partial<SceneState>) => flushSync(() => set((s) => ({ ...s, ...p, x: { ...s.x, ...(p.x ?? {}) }, bt: { ...s.bt, ...(p.bt ?? {}) }, lt: { ...s.lt, ...(p.lt ?? {}) }, sv: { ...s.sv, ...(p.sv ?? {}) } }) as SceneState))
  w.st = st
  return (
    <div className="sc-v2"><div className="sc is-look-a">
      <div className="sc-window" style={{ width: 1440, height: 900 }}>
        <div className="sc-app" style={{ width: 1440, height: 900, ['--sc-h' as string]: '900px' }} data-screen={st.screen}>
          <DesktopApp state={st} />
        </div>
      </div>
    </div></div>
  )
}
document.documentElement.classList.add('dark')
createRoot(document.getElementById('root')!).render(<Cap />)
