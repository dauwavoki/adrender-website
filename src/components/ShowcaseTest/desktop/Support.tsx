import { ArrowLeft, ChatCircle, Lightbulb, PaperPlaneRight, Plus, X } from '@phosphor-icons/react'
import type { SceneState } from '../engine/story'
import { cx } from '../../site/cx'

/**
 * The Support panel: Get help and Suggest a feature, as drawn from the Nov 21 screenshots and the customer article.
 * Desktop: a popover over the bottom right, by the Help button. Phone: full screen (Profile → Help chat).
 * The AI introduces itself by name and says it is an AI; names are picked at random per chat in the app.
 */
const ME_NAME = 'Jordan Lee'

export const HELP_SUBJECT = 'Make an ad bigger'
export const HELP_MESSAGE = 'I have a 1K ad I like. How do I get a larger version of it?'
export const HELP_REPLY_A = "Hi, I'm Hazel, AdRender's AI support assistant."
export const HELP_REPLY_B =
  'Open the ad in My Ads Library and press the Upscale icon next to Use. It adds the ad as your template and opens Settings. Pick 2K or 4K, then press Render. The larger copy lands in your collection and your original stays as it is.'
export const IDEA_NAME = 'Schedule ads to post'
export const IDEA_MESSAGE = 'It would help to pick a day and time for an ad to go out, so I can plan a week at once.'
export const IDEA_REPLY_A = "Hi, I'm Sunny, AdRender's AI support assistant."
export const IDEA_REPLY_B = "Thanks, I've logged your idea. When a feature launches, you get a message in this chat and an email."

function Dots() {
  return (
    <span className="scv2-typing" data-sc="sc-help-typing" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  )
}

function Thread({ state, title, message, replyA, replyB }: { state: SceneState; title: string; message: string; replyA: string; replyB: string }) {
  return (
    <>
      <div className="scv2-sup-head">
        <span className="scv2-sup-back" data-sc="sc-help-back">
          <ArrowLeft size={16} />
        </span>
        <span className="scv2-sup-dot" />
        <span className="scv2-sup-ai">AI</span>
        <span className="scv2-sup-title">{title}</span>
      </div>
      <div className="scv2-sup-thread">
        <div className="scv2-sup-me" data-sc="sc-help-me">
          <small>{ME_NAME}</small>
          <p>{message}</p>
        </div>
        {state.x.reply === 1 ? <Dots /> : null}
        {state.x.reply === 2 ? (
          <div className="scv2-sup-ai-msg sc-fade-in" data-sc="sc-help-reply">
            <p>
              <b>{replyA}</b>
            </p>
            <p>{replyB}</p>
          </div>
        ) : null}
      </div>
      <div className="scv2-sup-reply">
        <span>Reply...</span>
        <PaperPlaneRight size={16} />
      </div>
    </>
  )
}

function Form({ state, kind }: { state: SceneState; kind: 'help' | 'idea' }) {
  const help = kind === 'help'
  const ready = state.x.subject.length > 0 && state.x.message.length > 0
  return (
    <>
      <div className="scv2-sup-head">
        <span className="scv2-sup-back" data-sc="sc-help-back">
          <ArrowLeft size={16} />
        </span>
        <span className="scv2-sup-title">{help ? 'New ticket' : 'Suggest a feature'}</span>
      </div>
      <div className="scv2-sup-form">
        <label>{help ? 'Subject' : 'Feature name'}</label>
        <span className={cx('scv2-sup-field', state.x.message.length === 0 && state.x.subject.length > 0 && 'is-focus')} data-sc="sc-help-subject">
          {state.x.subject || <i>{help ? 'Brief description of your issue' : 'Name the feature'}</i>}
        </span>
        <label>Message</label>
        <span className={cx('scv2-sup-field is-area', state.x.message.length > 0 && 'is-focus')} data-sc="sc-help-message">
          {state.x.message || <i>{help ? 'Describe your issue in detail...' : 'Describe the idea...'}</i>}
        </span>
        <span className={cx('scv2-sup-send', ready && 'is-ready')} data-sc="sc-help-send">
          <PaperPlaneRight size={16} />
        </span>
      </div>
    </>
  )
}

/** The panel body for every state. `narrow` is the phone: the two buttons read Help and Suggest. */
export function SupportBody({ state, narrow }: { state: SceneState; narrow: boolean }) {
  const view = state.x.help
  if (view === 'help' || view === 'idea') return <Form state={state} kind={view} />
  if (view === 'helpT') return <Thread state={state} title={HELP_SUBJECT} message={HELP_MESSAGE} replyA={HELP_REPLY_A} replyB={HELP_REPLY_B} />
  if (view === 'ideaT') return <Thread state={state} title={IDEA_NAME} message={IDEA_MESSAGE} replyA={IDEA_REPLY_A} replyB={IDEA_REPLY_B} />
  return (
    <>
      <div className="scv2-sup-head">
        <span className="scv2-sup-title is-big">Support</span>
        <span className="sc-grow" />
        <span className="scv2-sup-btn" data-sc="sc-help-new">
          <Plus size={14} />
          {narrow ? 'Help' : 'Get help'}
        </span>
        <span className="scv2-sup-btn" data-sc="sc-help-idea">
          <Lightbulb size={14} />
          {narrow ? 'Suggest' : 'Suggest a feature'}
        </span>
      </div>
      <div className="scv2-sup-empty">
        <ChatCircle size={34} />
        <p>No support requests yet</p>
        <small>Choose Get help to open a ticket.</small>
      </div>
    </>
  )
}

/** Desktop popover. */
export function SupportPanel({ state }: { state: SceneState }) {
  if (state.x.help === 'off') return null
  return (
    <div className="scv2-support sc-pop-up" data-sc="sc-support">
      <SupportBody state={state} narrow={false} />
    </div>
  )
}

/** Phone: full screen, with a Close button. */
export function PhoneSupport({ state }: { state: SceneState }) {
  if (state.x.help === 'off') return null
  return (
    <div className="scv2-support is-phone" data-sc="sc-support">
      <span className="scv2-sup-close" data-sc="sc-help-close">
        <X size={16} />
        Close
      </span>
      <SupportBody state={state} narrow />
    </div>
  )
}

/** Phone: Profile in the bottom bar opens this list. Help chat is the way into Support. */
export function PhoneProfileMenu({ light = false }: { light?: boolean }) {
  const rows = ['Home', 'Brands & Campaigns', 'Help chat', 'Profile & account', 'Plans & billing', 'Appearance', 'Workspaces', 'Create workspace', 'Sign out']
  return (
    <div className="scv2-pmenu sc-rise-in" data-sc="sc-pmenu">
      {rows.map((row) => (
        <span
          key={row}
          className={cx('scv2-pmenu-row', row === 'Help chat' && 'is-help', row === 'Appearance' && 'is-appearance')}
          data-sc={row === 'Help chat' ? 'sc-pmenu-help' : row === 'Home' ? 'sc-pmenu-home' : row === 'Appearance' ? 'sc-pmenu-appearance' : undefined}
        >
          {row}
          {row === 'Appearance' ? (
            <span className="sc-segmented scv2-pmenu-seg">
              <span className={light ? 'is-on' : undefined} data-sc="sc-pmenu-light">Light</span>
              <span className={light ? undefined : 'is-on'}>Dark</span>
            </span>
          ) : null}
        </span>
      ))}
    </div>
  )
}
