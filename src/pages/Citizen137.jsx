import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, Tabs, StatusBadge, Callout, faNum } from '../components/ui.jsx'
import { requests137, request137Stats } from '../data/demoData.js'
import { getLocalCitizenRequests, saveLocalCitizenRequest } from './citizen/citizenSession.js'

const tabs = [
  { key: 'register', label: 'ثبت درخواست' },
  { key: 'track', label: 'پیگیری درخواست' },
  { key: 'recent', label: 'درخواست‌های اخیر' },
]

const requestTypes = ['درخواست عمومی', 'گزارش مشکل', 'پیشنهاد', 'انتقاد']
const subjects = ['معابر و آسفالت', 'روشنایی معابر', 'فضای سبز و بوستان', 'پسماند و نظافت', 'آب و فاضلاب', 'ترافیک و حمل‌ونقل', 'سایر']

const trackSteps = ['ثبت درخواست', 'بررسی در واحد مربوطه', 'اقدام و اجرا', 'پاسخ نهایی به شهروند']

function stepIndex(status) {
  if (status === 'پاسخ داده شد') return 4
  if (status === 'ارجاع به واحد') return 3
  return 2
}

export default function Citizen137({ embedded = false } = {}) {
  const [tab, setTab] = useState('register')
  const [submitted, setSubmitted] = useState(null)
  const [trackCode, setTrackCode] = useState('')
  const [tracked, setTracked] = useState(null)
  const [trackError, setTrackError] = useState(false)

  const detailBase = embedded ? '/citizen/requests' : '/citizen137'

  const handleRegister = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const code = '۱۳۷-۱۴۰۳-' + faNum(2800 + Math.floor(Math.random() * 199))
    saveLocalCitizenRequest({
      code,
      type: form.get('type') || 'درخواست عمومی',
      subject: form.get('subject') || 'درخواست شهروندی',
      address: form.get('address') || 'بدون نشانی ثبت‌شده',
      date: '۱۴۰۳/۰۹/۲۷',
      status: 'در حال بررسی',
    })
    setSubmitted(code)
  }

  const handleTrack = (e) => {
    e.preventDefault()
    const found = [...getLocalCitizenRequests(), ...requests137].find((r) => r.code === trackCode.trim())
    if (found) {
      setTracked(found)
      setTrackError(false)
    } else {
      setTracked(null)
      setTrackError(true)
    }
  }

  return (
    <>
      {!embedded && (
        <PageHero
          title="سامانه ۱۳۷ — پاسخگویی به درخواست‌های شهروندی"
          text="درخواست‌های عمومی، گزارش مشکلات شهری، پیشنهادها و انتقادهای خود را ثبت کنید و وضعیت آن را پیگیری نمایید."
          crumb={[{ label: 'خانه', to: '/' }, { label: 'سامانه ۱۳۷' }]}
        />
      )}

      {/* آمار */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="grid grid-4">
            {request137Stats.map((s, i) => (
              <div className="stat" key={i}>
                <div className="num">{s.num}</div>
                <div className="lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={"section" + (embedded ? " citizen-embedded-section" : "")}>
        <div className="container">
          <Tabs tabs={tabs} active={tab} onChange={setTab} />

          {/* ثبت درخواست */}
          {tab === 'register' && (
            <div className="fade-up">
              {submitted ? (
                <div className="success-box">
                  <span className="ic"><Icon name="check" /></span>
                  <div>
                    <strong>درخواست شما با موفقیت ثبت شد</strong>
                    <p>کد رهگیری درخواست شما: <strong style={{ color: 'var(--primary-700)' }}>{submitted}</strong> — با این کد می‌توانید از بخش «پیگیری درخواست» وضعیت آن را دنبال کنید.</p>
                    <div className="mt-2" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {embedded && (
                        <Link to="/citizen/requests" className="btn btn-primary btn-sm">
                          مشاهده در درخواست‌های من <Icon name="arrowLeft" />
                        </Link>
                      )}
                      <button className="btn btn-ghost btn-sm" onClick={() => setSubmitted(null)}>
                        <Icon name="plus" /> ثبت درخواست جدید
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form className="form-card" onSubmit={handleRegister}>
                  <h3 style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
                    <Icon name="bell" /> ثبت درخواست جدید
                  </h3>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="rtype">نوع درخواست</label>
                      <select id="rtype" name="type" defaultValue="گزارش مشکل">
                        {requestTypes.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="rsubject">موضوع</label>
                      <select id="rsubject" name="subject" defaultValue="معابر و آسفالت">
                        {subjects.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="raddress">آدرس یا موقعیت</label>
                      <input id="raddress" name="address" type="text" placeholder="مثال: خیابان امام خمینی، کوچه ۱۲" />
                    </div>
                    <div className="field">
                      <label htmlFor="rphone">شماره تماس</label>
                      <input id="rphone" name="phone" type="tel" placeholder="۰۹۱۲xxx" />
                    </div>
                    <div className="field" style={{ gridColumn: '1 / -1' }}>
                      <label htmlFor="rdesc">شرح درخواست</label>
                      <textarea id="rdesc" name="description" rows="4" placeholder="توضیح کوتاه درباره درخواست یا مشکل..."></textarea>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    <Icon name="send" /> ثبت درخواست
                  </button>
                  <p className="text-muted mt-2" style={{ fontSize: '.88rem', fontWeight: 600 }}>
                    این فرم نمایشی است؛ پس از ثبت، کد رهگیری برای پیگیری صادر می‌شود.
                  </p>
                </form>
              )}
            </div>
          )}

          {/* پیگیری */}
          {tab === 'track' && (
            <div className="fade-up">
              <form className="form-card" onSubmit={handleTrack} style={{ marginBottom: 24 }}>
                <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
                  <Icon name="ticket" /> پیگیری با کد رهگیری
                </h3>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={trackCode}
                    onChange={(e) => setTrackCode(e.target.value)}
                    placeholder="مثال: ۱۳۷-۱۴۰۳-۲۸۴۱"
                    aria-label="کد رهگیری"
                    style={{ flex: 1, minWidth: 220, border: '1.5px solid var(--line-2)', borderRadius: 6, padding: '12px 14px' }}
                  />
                  <button type="submit" className="btn btn-primary">
                    <Icon name="search" /> جست‌وجو
                  </button>
                </div>
                {trackError && (
                  <p className="mt-2" style={{ color: '#b91c1c', fontWeight: 700, fontSize: '.92rem' }}>
                    درخواستی با این کد رهگیری یافت نشد. کد را بررسی کنید.
                  </p>
                )}
              </form>

              {tracked && (
                <div className="card" style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
                    <div>
                      <strong style={{ fontSize: '1.1rem' }}>{tracked.subject}</strong>
                      <div className="code-text">کد رهگیری: {tracked.code} · {tracked.type} · {tracked.date}</div>
                    </div>
                    <StatusBadge status={tracked.status} />
                  </div>
                  <div className="timeline">
                    {trackSteps.map((s, i) => {
                      const done = i < stepIndex(tracked.status)
                      return (
                        <div className="timeline-item" key={i} style={{ opacity: done ? 1 : 0.45 }}>
                          <div className="t-title">{s}</div>
                          <span className="text-muted" style={{ fontSize: '.9rem', fontWeight: 600 }}>
                            {done ? 'انجام شده' : 'در انتظار'}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                  <p className="text-muted mt-2" style={{ fontSize: '.92rem', fontWeight: 600 }}>
                    <Icon name="pin" size={15} /> {tracked.address}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* درخواست‌های اخیر */}
          {tab === 'recent' && (
            <div className="table-wrap fade-up">
              <table className="data">
                <thead>
                  <tr><th>کد رهگیری</th><th>نوع</th><th>موضوع</th><th>تاریخ ثبت</th><th>وضعیت</th></tr>
                </thead>
                <tbody>
                  {requests137.map((r) => (
                    <tr key={r.code}>
                      <td>
                        <Link to={`${detailBase}/${encodeURIComponent(r.code)}`} className="ann-title">{r.code}</Link>
                      </td>
                      <td>{r.type}</td>
                      <td>
                        <Link to={`${detailBase}/${encodeURIComponent(r.code)}`}>{r.subject}</Link>
                      </td>
                      <td className="muted">{r.date}</td>
                      <td><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-3">
            <Callout icon="phone" title="سامانه ۱۳۷ به صورت شبانه‌روزی پاسخ‌گوست">
              برای موارد فوری می‌توانید با شماره ۱۳۷ تماس بگیرید. درخواست‌های ثبت‌شده در سامانه حداکثر ظرف ۴۸ ساعت بررسی و پاسخ داده می‌شوند.
            </Callout>
          </div>
        </div>
      </section>
    </>
  )
}
