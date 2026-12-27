import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import CityMap from '../components/CityMap.jsx'
import { PageHero, StatusBadge, Callout, faNum } from '../components/ui.jsx'
import { streets, streetMapStreets } from '../data/demoData.js'

export default function StreetNaming({ embedded = false } = {}) {
  const [selected, setSelected] = useState('خیابان امام خمینی')
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const filtered = useMemo(
    () => streets.filter((s) => s.name.includes(query.trim())),
    [query]
  )

  const selectedStreet = streets.find((s) => s.name === selected) || streets[0]

  const named = streets.filter((s) => s.status === 'نام‌گذاری شده').length
  const reviewing = streets.filter((s) => s.status === 'در حال بررسی').length

  return (
    <>
      {!embedded && (
        <PageHero
          title="نام‌گذاری معابر شهر"
          text="نقشه معابر مهریز را ببینید، نام معابر را جست‌وجو کنید و برای نام‌گذاری معابر جدید پیشنهاد ثبت نمایید."
          crumb={[{ label: 'خانه', to: '/' }, { label: 'نام‌گذاری معابر' }]}
        />
      )}

      {/* آمار */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="grid grid-3">
            <div className="stat"><div className="num">{faNum(named)}</div><div className="lbl">معبر نام‌گذاری‌شده</div></div>
            <div className="stat"><div className="num">{faNum(reviewing)}</div><div className="lbl">پیشنهاد در حال بررسی</div></div>
            <div className="stat"><div className="num">۱</div><div className="lbl">پیشنهاد جدید این ماه</div></div>
          </div>
        </div>
      </section>

      {/* نقشه */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>نقشه معابر مهریز</h2>
            <p>روی نام هر معبر کلیک کنید تا اطلاعات آن در جدول زیر مشخص شود.</p>
          </div>
          <div className="city-map-layout">
            <div className="map-wrap">
              <CityMap
                streets={streetMapStreets}
                selectedStreet={selected}
                onSelectStreet={setSelected}
              />
              <p className="map-note">
                <Icon name="info" size={16} /> روی معبر کلیک کنید یا از دکمه‌های زیر نقشه برای انتخاب معبر استفاده نمایید؛ مشخصات معبر انتخاب‌شده در پنل روبه‌رو نمایش داده می‌شود.
              </p>
            </div>

            <aside className="detail-panel map-detail-panel" aria-live="polite">
              <span className="badge">{selectedStreet.type}</span>
              <h2>{selectedStreet.name}</h2>
              <div className="price-row"><span>وضعیت نام‌گذاری</span><StatusBadge status={selectedStreet.status} /></div>
              <div className="price-row"><span>تاریخ تصویب</span><span>{selectedStreet.date}</span></div>
              <p className="text-muted mt-2">
                این معبر در نقشه شماتیک شهر مشخص شده است. برای معبرهای بدون نام یا اصلاح نام، پیشنهاد خود را از فرم زیر ثبت کنید.
              </p>
              <div className="mt-2" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href="#street-proposal" className="btn btn-primary btn-sm">
                  ثبت پیشنهاد برای این معبر <Icon name="arrowLeft" />
                </a>
                <Link to="/city-map" className="btn btn-ghost btn-sm">
                  <Icon name="map" /> نقشه جامع شهر
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* جدول معابر */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>فهرست معابر</h2>
          </div>
          <div className="filter-bar">
            <div className="search-box">
              <Icon name="search" size={19} />
              <input
                type="search"
                placeholder="جست‌وجوی نام معبر..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="جست‌وجوی معبر"
              />
            </div>
          </div>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr><th>نام معبر</th><th>نوع</th><th>وضعیت</th><th>تاریخ تصویب</th></tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr
                    key={s.name}
                    onClick={() => setSelected(s.name)}
                    style={{ cursor: 'pointer', background: selected === s.name ? 'var(--primary-50)' : undefined }}
                  >
                    <td><strong>{s.name}</strong></td>
                    <td>{s.type}</td>
                    <td><StatusBadge status={s.status} /></td>
                    <td className="muted">{s.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ثبت پیشنهاد */}
      <section className="section" id="street-proposal">
        <div className="container">
          <div className="grid grid-2" style={{ gap: 32, alignItems: 'start' }}>
            <div>
              <div className="section-head" style={{ marginBottom: 20 }}>
                <h2>پیشنهاد نام‌گذاری جدید</h2>
                <p>اگر برای یک معبر بدون نام، نامی در ذهن دارید، پیشنهاد خود را ثبت کنید. پیشنهادها در شورای شهر بررسی می‌شوند.</p>
              </div>
              <Callout icon="info" title="فرایند بررسی پیشنهاد">
                پیشنهادهای ثبت‌شده ابتدا در کمیسیون نام‌گذاری بررسی و در صورت تأیید، در جلسه علنی شورای شهر تصویب می‌شوند. نتیجه از طریق سامانه ۱۳۷ به پیشنهاددهنده اطلاع‌رسانی می‌شود.
              </Callout>
            </div>

            {submitted ? (
              <div className="success-box">
                <span className="ic"><Icon name="check" /></span>
                <div>
                  <strong>پیشنهاد شما ثبت شد</strong>
                  <p>پیشنهاد نام‌گذاری با موفقیت ثبت و به کمیسیون نام‌گذاری ارجاع شد. نتیجه بررسی از طریق سامانه ۱۳۷ اطلاع‌رسانی می‌شود.</p>
                  <button className="btn btn-ghost btn-sm mt-2" onClick={() => setSubmitted(false)}>
                    <Icon name="plus" /> ثبت پیشنهاد جدید
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-card" onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
                <h3 style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
                  <Icon name="edit" /> فرم پیشنهاد نام‌گذاری
                </h3>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="sname">نام پیشنهادی</label>
                    <input id="sname" type="text" placeholder="مثال: کوچه شهید رجایی" />
                  </div>
                  <div className="field">
                    <label htmlFor="stype">نوع معبر</label>
                    <select id="stype" defaultValue="کوچه">
                      <option>خیابان</option>
                      <option>بلوار</option>
                      <option>کوچه</option>
                      <option>میدان</option>
                    </select>
                  </div>
                  <div className="field" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="saddress">موقعیت یا آدرس معبر</label>
                    <input id="saddress" type="text" placeholder="مثال: خیابان امام خمینی، کوچه ۸" />
                  </div>
                  <div className="field" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="sreason">دلیل پیشنهاد</label>
                    <textarea id="sreason" rows="3" placeholder="توضیح کوتاه درباره دلیل انتخاب این نام..."></textarea>
                  </div>
                  <div className="field" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="sby">نام پیشنهاددهنده</label>
                    <input id="sby" type="text" placeholder="نام و نام خانوادگی" />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">
                  <Icon name="send" /> ثبت پیشنهاد
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
