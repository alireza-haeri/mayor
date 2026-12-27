import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import CityMap from '../components/CityMap.jsx'
import { PageHero, Tabs, Stepper, FactList, StatusBadge, Callout, faNum } from '../components/ui.jsx'
import { citizenLoginUrl } from './citizen/citizenSession.js'
import { permitRequests as initialRequests, zoningParcels } from '../data/demoData.js'

const requestTypes = ['پروانه ساختمانی', 'پایان‌کار', 'استعلام کاربری', 'تمدید پروانه']
const stages = ['ثبت درخواست', 'بررسی کارشناسی', 'پرداخت عوارض', 'صدور پروانه']

function stageForStatus(status) {
  if (status === 'صادر شده') return 4
  if (status === 'در انتظار پرداخت') return 3
  return 2
}

export default function UrbanPermits({ embedded = false } = {}) {
  const [tab, setTab] = useState('register')
  const [requests, setRequests] = useState(initialRequests)
  const [submittedCode, setSubmittedCode] = useState(null)
  const [trackCode, setTrackCode] = useState('')
  const [tracked, setTracked] = useState(null)
  const [trackError, setTrackError] = useState(false)
  const [selectedParcel, setSelectedParcel] = useState(zoningParcels[0])
  const [parcelQuery, setParcelQuery] = useState('')
  const [usageFilter, setUsageFilter] = useState('all')

  const tabs = [
    { key: 'register', label: 'ثبت درخواست' },
    { key: 'track', label: 'پیگیری پروانه', count: requests.length },
    { key: 'zoning', label: 'استعلام ملک روی نقشه' },
    { key: 'guide', label: 'راهنما و مدارک' },
  ]

  const parcels = useMemo(() => zoningParcels.filter((p) => {
    const matchesUsage = usageFilter === 'all' || p.usage === usageFilter
    const q = parcelQuery.trim()
    const matchesQuery = !q || `${p.name} ${p.address} ${p.usage}`.includes(q)
    return matchesUsage && matchesQuery
  }), [parcelQuery, usageFilter])

  const handleRegister = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const code = 'شهرسازی-۱۴۰۳-' + faNum(105 + Math.floor(Math.random() * 80))
    const newRequest = {
      id: `permit-${Date.now()}`,
      code,
      type: form.get('type') || 'پروانه ساختمانی',
      applicant: form.get('applicant') || 'شهروند نمونه',
      deedPlate: form.get('deedPlate') || '—',
      address: form.get('address') || 'مهریز',
      date: '۱۴۰۳/۰۹/۲۷',
      status: 'در حال بررسی',
      stage: 2,
      area: form.get('area') ? `${form.get('area')} مترمربع` : '—',
      floors: form.get('floors') || '—',
    }
    setRequests((prev) => [newRequest, ...prev])
    setSubmittedCode(code)
    setTrackCode(code)
    setTracked(newRequest)
  }

  const handleTrack = (e) => {
    e.preventDefault()
    const found = requests.find((r) => r.code === trackCode.trim())
    setTracked(found || null)
    setTrackError(!found)
  }

  return (
    <>
      {!embedded && (
        <PageHero
          title="شهرسازی، پروانه و استعلام ملک"
          text="درخواست پروانه یا پایان‌کار ثبت کنید، وضعیت پرونده را پیگیری نمایید و کاربری و امکان صدور پروانه قطعات نمونه شهر را روی نقشه ببینید."
          crumb={[{ label: 'خانه', to: '/' }, { label: 'خدمات الکترونیک', to: '/citizen-login' }, { label: 'شهرسازی و پروانه' }]}
        />
      )}

      <section className={"section" + (embedded ? " citizen-embedded-section" : "")}>
        <div className="container">
          <Stepper steps={[
            { title: 'ثبت درخواست', text: 'انتخاب نوع درخواست و ملک' },
            { title: 'بررسی کارشناسی', text: 'کنترل مدارک و ضوابط شهرسازی' },
            { title: 'پرداخت عوارض', text: 'محاسبه و پرداخت نمایشی' },
            { title: 'صدور پروانه', text: 'تحویل و پیگیری نتیجه' },
          ]} />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />

          {tab === 'register' && (
            <div className="fade-up">
              {submittedCode ? (
                <div className="success-box">
                  <span className="ic"><Icon name="check" /></span>
                  <div>
                    <strong>درخواست شهرسازی شما ثبت شد</strong>
                    <p>کد پیگیری: <strong style={{ color: 'var(--primary-700)' }}>{submittedCode}</strong> — درخواست در مرحله بررسی کارشناسی قرار گرفت.</p>
                    <div className="mt-2" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => setTab('track')}>
                        پیگیری همین درخواست <Icon name="arrowLeft" />
                      </button>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSubmittedCode(null)}>
                        <Icon name="plus" /> ثبت درخواست جدید
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="detail-layout">
                  <form className="form-card" onSubmit={handleRegister}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Icon name="building" /> فرم ثبت درخواست
                    </h2>
                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="permit-type">نوع درخواست</label>
                        <select id="permit-type" name="type" defaultValue="پروانه ساختمانی">
                          {requestTypes.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="permit-applicant">نام متقاضی</label>
                        <input id="permit-applicant" name="applicant" type="text" placeholder="نام و نام خانوادگی" />
                      </div>
                      <div className="field">
                        <label htmlFor="permit-plate">پلاک ثبتی</label>
                        <input id="permit-plate" name="deedPlate" type="text" placeholder="مثال: ۱۲۳ فرعی از ۴۵ اصلی" />
                      </div>
                      <div className="field">
                        <label htmlFor="permit-address">نشانی ملک</label>
                        <input id="permit-address" name="address" type="text" placeholder="خیابان، کوچه و پلاک" />
                      </div>
                      <div className="field">
                        <label htmlFor="permit-area">مساحت زمین (مترمربع)</label>
                        <input id="permit-area" name="area" type="text" inputMode="numeric" placeholder="۱۸۰" />
                      </div>
                      <div className="field">
                        <label htmlFor="permit-floors">تعداد طبقات درخواستی</label>
                        <input id="permit-floors" name="floors" type="text" placeholder="۲ طبقه" />
                      </div>
                      <div className="field" style={{ gridColumn: '1 / -1' }}>
                        <label htmlFor="permit-desc">شرح درخواست</label>
                        <textarea id="permit-desc" name="description" rows="3" placeholder="توضیح کوتاه درباره درخواست..."></textarea>
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      <Icon name="send" /> ثبت درخواست و دریافت کد پیگیری
                    </button>
                    <p className="text-muted mt-2 demo-note">این فرم نمایشی است؛ کد صادرشده فقط در همین صفحه برای تجربه قالب قابل پیگیری است.</p>
                  </form>

                  <aside className="detail-sidebar">
                    <div className="detail-panel">
                      <h2>پرونده‌های اخیر</h2>
                      <div className="related-text-list">
                        {requests.slice(0, 3).map((r) => (
                          <button key={r.id} type="button" className="related-text-item" onClick={() => { setTrackCode(r.code); setTracked(r); setTrackError(false); setTab('track') }}>
                            <strong>{r.type} · {r.code}</strong>
                            <span>{r.address}</span>
                            <StatusBadge status={r.status} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <Callout icon="map" title="قبل از ثبت، کاربری ملک را ببینید">
                      در تب «استعلام ملک روی نقشه» می‌توانید قطعات نمونه، کاربری، تراکم و امکان صدور پروانه را بررسی کنید.
                    </Callout>
                  </aside>
                </div>
              )}
            </div>
          )}

          {tab === 'track' && (
            <div className="fade-up">
              <form className="form-card" onSubmit={handleTrack} style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: '1.15rem', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon name="ticket" /> پیگیری پرونده شهرسازی
                </h2>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={trackCode}
                    onChange={(e) => setTrackCode(e.target.value)}
                    placeholder="مثال: شهرسازی-۱۴۰۳-۱۰۴"
                    aria-label="کد پیگیری شهرسازی"
                    style={{ flex: 1, minWidth: 220, border: '1.5px solid var(--line-2)', borderRadius: 6, padding: '12px 14px' }}
                  />
                  <button type="submit" className="btn btn-primary"><Icon name="search" /> جست‌وجو</button>
                </div>
                {trackError && <p className="mt-2" style={{ color: '#b91c1c', fontWeight: 700 }}>پرونده‌ای با این کد در داده نمایشی یافت نشد.</p>}
                <div className="sample-row mt-2">
                  {initialRequests.map((r) => (
                    <button key={r.id} type="button" className="filter-btn" onClick={() => { setTrackCode(r.code); setTracked(r); setTrackError(false) }}>{r.code}</button>
                  ))}
                </div>
              </form>

              {tracked && (
                <div className="card" style={{ padding: 24 }}>
                  <div className="detail-title-row mb-1">
                    <div>
                      <strong style={{ fontSize: '1.15rem' }}>{tracked.type}</strong>
                      <div className="code-text">کد پیگیری {tracked.code} · ثبت {tracked.date}</div>
                    </div>
                    <StatusBadge status={tracked.status} />
                  </div>
                  <div className="timeline request-timeline">
                    {stages.map((stage, i) => {
                      const currentStage = tracked.stage || stageForStatus(tracked.status)
                      const done = i < currentStage
                      return (
                        <div className="timeline-item" key={stage} style={{ opacity: done ? 1 : 0.5 }}>
                          <div className="t-date">{done ? (i === currentStage - 1 ? 'مرحله فعلی' : 'انجام شده') : 'در انتظار'}</div>
                          <div className="t-title">{stage}</div>
                        </div>
                      )
                    })}
                  </div>
                  <p className="text-muted" style={{ fontWeight: 600 }}>
                    <Icon name="pin" size={15} /> {tracked.address} · {tracked.area} · {tracked.floors}
                  </p>
                </div>
              )}
            </div>
          )}

          {tab === 'zoning' && (
            <div className="fade-up">
              <div className="filter-bar">
                <div className="search-box">
                  <Icon name="search" size={19} />
                  <input type="search" value={parcelQuery} onChange={(e) => setParcelQuery(e.target.value)} placeholder="جست‌وجوی قطعه یا نشانی..." aria-label="جست‌وجوی قطعه شهری" />
                </div>
                <div className="filter-group" role="group" aria-label="فیلتر کاربری">
                  {['all', 'مسکونی', 'تجاری', 'اداری', 'فضای سبز'].map((u) => (
                    <button key={u} type="button" className={'filter-btn' + (usageFilter === u ? ' active' : '')} onClick={() => setUsageFilter(u)}>
                      {u === 'all' ? 'همه' : u}
                    </button>
                  ))}
                </div>
              </div>

              <div className="city-map-layout">
                <div className="map-wrap">
                  <CityMap points={parcels} selectedPointId={selectedParcel?.id} onSelectPoint={setSelectedParcel} showSelectList={false} />
                  <p className="map-note"><Icon name="info" size={16} /> قطعه موردنظر را روی نقشه یا جدول زیر انتخاب کنید تا ضوابط صدور پروانه آن نمایش داده شود.</p>
                </div>
                <aside className="detail-panel map-detail-panel" aria-live="polite">
                  {selectedParcel ? (
                    <>
                      <span className="badge">{selectedParcel.usage}</span>
                      <h2>{selectedParcel.name}</h2>
                      <FactList items={[
                        { label: 'نشانی', value: selectedParcel.address },
                        { label: 'مساحت', value: `${faNum(selectedParcel.area)} مترمربع` },
                        { label: 'سطح اشغال مجاز', value: selectedParcel.occupancy },
                        { label: 'تراکم مجاز', value: selectedParcel.density },
                        { label: 'طبقات مجاز', value: selectedParcel.floors },
                        { label: 'وضعیت پروانه', value: <StatusBadge status={selectedParcel.status} /> },
                      ]} />
                      <p className="text-muted mt-2">{selectedParcel.permit}</p>
                      <button type="button" className="btn btn-primary btn-sm mt-2" onClick={() => setTab('register')}>
                        ثبت درخواست برای این محدوده <Icon name="arrowLeft" />
                      </button>
                    </>
                  ) : <p className="text-muted">قطعه‌ای را انتخاب کنید.</p>}
                </aside>
              </div>

              <div className="table-wrap mt-3">
                <table className="data">
                  <thead><tr><th>قطعه</th><th>کاربری</th><th>نشانی</th><th>مساحت</th><th>وضعیت پروانه</th></tr></thead>
                  <tbody>
                    {parcels.map((p) => (
                      <tr key={p.id} onClick={() => setSelectedParcel(p)} style={{ cursor: 'pointer', background: selectedParcel?.id === p.id ? 'var(--primary-50)' : undefined }}>
                        <td><strong>{p.name}</strong></td>
                        <td><span className="badge">{p.usage}</span></td>
                        <td className="muted">{p.address}</td>
                        <td className="muted">{faNum(p.area)} مترمربع</td>
                        <td><StatusBadge status={p.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {parcels.length === 0 && <p className="text-muted mt-2" style={{ fontWeight: 700 }}>قطعه‌ای با این مشخصات یافت نشد.</p>}
            </div>
          )}

          {tab === 'guide' && (
            <div className="grid grid-2 fade-up" style={{ gap: 24, alignItems: 'start' }}>
              <div className="detail-panel">
                <h2>مراحل کلی صدور پروانه</h2>
                <ul className="check-list">
                  <li><Icon name="check" size={18}/><span>ثبت درخواست و دریافت کد پیگیری</span></li>
                  <li><Icon name="check" size={18}/><span>استعلام کاربری، مالکیت و ضوابط طرح تفصیلی</span></li>
                  <li><Icon name="check" size={18}/><span>بررسی نقشه و تأیید کارشناسی</span></li>
                  <li><Icon name="check" size={18}/><span>محاسبه و پرداخت عوارض مربوط</span></li>
                  <li><Icon name="check" size={18}/><span>صدور پروانه و تحویل به متقاضی</span></li>
                </ul>
              </div>
              <div className="detail-panel">
                <h2>مدارک موردنیاز (نمایشی)</h2>
                <ul className="check-list">
                  <li><Icon name="doc" size={18}/><span>سند مالکیت یا مدارک مثبته مالکیت</span></li>
                  <li><Icon name="doc" size={18}/><span>کارت ملی و شناسنامه متقاضی</span></li>
                  <li><Icon name="doc" size={18}/><span>نقشه‌های معماری و فرم‌های تکمیل‌شده</span></li>
                  <li><Icon name="doc" size={18}/><span>رسید پرداخت عوارض و هزینه‌های قانونی</span></li>
                </ul>
                <div className="mt-3">
                  <Callout icon="info" title="توجه">
                    فهرست مدارک و تعرفه‌ها در این صفحه صرفاً برای نمایش قالب است و نسخه نهایی باید با ضوابط جاری شهرداری تنظیم شود.
                  </Callout>
                </div>
                <Link to={embedded ? "/citizen/bills/property" : citizenLoginUrl("/citizen/bills/property")} className="btn btn-ghost btn-sm mt-3">مشاهده عوارض ملک <Icon name="arrowLeft" /></Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
