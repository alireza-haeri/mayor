import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import CityMap from '../components/CityMap.jsx'
import { PageHero, Tabs, Stepper, StatusBadge, Callout, faNum, faPrice } from '../components/ui.jsx'
import { bannerLocations, reservations } from '../data/demoData.js'

const tabs = [
  { key: 'new', label: 'رزرو جدید' },
  { key: 'mine', label: 'رزروهای من', count: reservations.length },
]

const processSteps = [
  { title: 'رزرو', text: 'انتخاب تابلو و بازه زمانی' },
  { title: 'تأیید ارشاد', text: 'بررسی طرح و محتوای تبلیغ' },
  { title: 'پرداخت', text: 'پرداخت آنلاین هزینه' },
  { title: 'نصب', text: 'نصب و بهره‌برداری از تابلو' },
]

const bannerPoints = bannerLocations.map((l) => ({
  id: `banner-${l.id}`,
  locationId: l.id,
  name: l.name,
  category: 'تابلوهای تبلیغاتی',
  x: l.x,
  y: l.y,
  address: l.address,
  detail: `${l.type} · ${l.size}`,
}))

export default function Banners({ embedded = false } = {}) {
  const [tab, setTab] = useState(() => (typeof window !== 'undefined' && window.location.hash === '#my-reservations' ? 'mine' : 'new'))
  const [locationId, setLocationId] = useState(bannerLocations[0].id)
  const [days, setDays] = useState(7)
  const [submitted, setSubmitted] = useState(null)

  const location = useMemo(
    () => bannerLocations.find((l) => l.id === locationId) || bannerLocations[0],
    [locationId]
  )
  const total = location.pricePerDay * days

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted('رزرو-۱۴۰۳-' + faNum(105 + Math.floor(Math.random() * 40)))
  }

  return (
    <>
      {!embedded && (
        <PageHero
          title="رزرو بنر و تبلیغات محیطی"
          text="تابلوها و بیلبوردهای شهری شهرداری مهریز را آنلاین رزرو کنید؛ از تأیید ارشاد تا نصب."
          crumb={[{ label: 'خانه', to: '/' }, { label: 'بنر و تبلیغات محیطی' }]}
        />
      )}

      <section className={"section" + (embedded ? " citizen-embedded-section" : "")}>
        <div className="container">
          <Stepper steps={processSteps} />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />

          {/* رزرو جدید */}
          {tab === 'new' && (
            <div className="fade-up">
              {submitted ? (
                <div className="success-box">
                  <span className="ic"><Icon name="check" /></span>
                  <div>
                    <strong>رزرو شما ثبت شد</strong>
                    <p>کد رزرو: <strong style={{ color: 'var(--primary-700)' }}>{submitted}</strong> — درخواست شما در مرحله «تأیید ارشاد» قرار گرفت و پس از تأیید، امکان پرداخت فراهم می‌شود.</p>
                    <button className="btn btn-ghost btn-sm mt-2" onClick={() => setSubmitted(null)}>
                      <Icon name="plus" /> رزرو جدید
                    </button>
                  </div>
                </div>
              ) : (
                <>
                <div className="grid grid-2" style={{ gap: 28, alignItems: 'start' }}>
                  <form className="form-card" onSubmit={handleSubmit}>
                    <h3 style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
                      <Icon name="image" /> فرم رزرو تابلو
                    </h3>
                    <div className="field">
                      <label htmlFor="blocation">موقعیت تابلو</label>
                      <select id="blocation" value={locationId} onChange={(e) => setLocationId(e.target.value)}>
                        {bannerLocations.map((l) => (
                          <option key={l.id} value={l.id}>{l.name} — {l.size}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="bstart">تاریخ شروع</label>
                        <input id="bstart" type="text" placeholder="۱۴۰۳/۱۰/۰۱" />
                      </div>
                      <div className="field">
                        <label htmlFor="bdays">مدت (روز)</label>
                        <input
                          id="bdays"
                          type="number"
                          min="1"
                          max="30"
                          value={days}
                          onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                        />
                      </div>
                    </div>
                    <div className="field">
                      <label htmlFor="bdesign">طرح تبلیغاتی (فایل)</label>
                      <input id="bdesign" type="file" accept=".pdf,.jpg,.png" />
                    </div>
                    <div className="field">
                      <label htmlFor="bname">نام متقاضی</label>
                      <input id="bname" type="text" placeholder="نام شخص یا مجموعه" />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      <Icon name="send" /> ثبت رزرو
                    </button>
                  </form>

                  {/* خلاصه قیمت */}
                  <div>
                    <div className="price-box">
                      <h3 style={{ fontSize: '1.05rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Icon name="wallet" /> خلاصه هزینه
                      </h3>
                      <div className="price-row"><span>موقعیت</span><span>{location.name}</span></div>
                      <div className="price-row"><span>نوع تابلو</span><span>{location.type} · {location.size}</span></div>
                      <div className="price-row"><span>قیمت هر روز</span><span>{faPrice(location.pricePerDay)} تومان</span></div>
                      <div className="price-row"><span>مدت</span><span>{faNum(days)} روز</span></div>
                      <div className="price-row total"><span>مبلغ قابل پرداخت</span><span>{faPrice(total)} تومان</span></div>
                    </div>
                    <div className="mt-3">
                      <Callout icon="info" title="نکته">
                        پس از ثبت رزرو، طرح تبلیغاتی در مرحله «تأیید ارشاد» بررسی می‌شود و در صورت تأیید، لینک پرداخت برای شما ارسال خواهد شد.
                      </Callout>
                    </div>
                  </div>
                </div>

                <div className="card mt-3" style={{ padding: 22 }}>
                  <div className="section-head" style={{ marginBottom: 16 }}>
                    <h2>موقعیت تابلو روی نقشه شهر</h2>
                    <p>تابلو انتخاب‌شده روی نقشه مشخص است؛ با کلیک روی هر نقطه می‌توانید موقعیت دیگری را برای رزرو انتخاب کنید.</p>
                  </div>
                  <CityMap
                    points={bannerPoints}
                    selectedPointId={`banner-${locationId}`}
                    onSelectPoint={(point) => setLocationId(point.locationId)}
                  />
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 14 }}>
                    <strong style={{ color: 'var(--primary-700)' }}>
                      <Icon name="pin" size={16} /> {location.name} — {location.address}
                    </strong>
                    <Link to="/city-map" className="link-more">مشاهده در نقشه جامع شهر <Icon name="arrowLeft" /></Link>
                  </div>
                </div>
                </>
              )}
            </div>
          )}

          {/* رزروهای من */}
          {tab === 'mine' && (
            <div className="table-wrap fade-up" id="my-reservations">
              <table className="data">
                <thead>
                  <tr><th>کد رزرو</th><th>نوع تابلو</th><th>موقعیت</th><th>بازه زمانی</th><th>مبلغ</th><th>وضعیت</th></tr>
                </thead>
                <tbody>
                  {reservations.map((r) => (
                    <tr key={r.code}>
                      <td><strong>{r.code}</strong></td>
                      <td>{r.type}</td>
                      <td>{r.location}</td>
                      <td className="muted">{r.period}</td>
                      <td>{r.amount}</td>
                      <td><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* موقعیت‌های موجود */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>موقعیت‌های قابل رزرو</h2>
            <p>قیمت‌ها به صورت روزانه محاسبه می‌شوند.</p>
          </div>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr><th>کد</th><th>موقعیت</th><th>نوع تابلو</th><th>ابعاد</th><th>قیمت هر روز</th><th>اقدام</th></tr>
              </thead>
              <tbody>
                {bannerLocations.map((l) => (
                  <tr key={l.id}>
                    <td><strong>{faNum(l.id)}</strong></td>
                    <td>{l.name}</td>
                    <td>{l.type}</td>
                    <td className="muted">{l.size}</td>
                    <td>{faPrice(l.pricePerDay)} تومان</td>
                    <td>
                      <button
                        type="button"
                        className="dl-link"
                        onClick={() => { setLocationId(l.id); setTab('new'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                      >
                        انتخاب برای رزرو <Icon name="arrowLeft" size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
