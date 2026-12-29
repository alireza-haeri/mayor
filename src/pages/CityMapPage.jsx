import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import CityMap from '../components/CityMap.jsx'
import { PageHero, Callout, StatusBadge, faPrice, faNum } from '../components/ui.jsx'
import { streets, cityFacilities, bannerLocations } from '../data/demoData.js'

const bannerPoints = bannerLocations.map((l) => ({
  id: `banner-${l.id}`,
  locationId: l.id,
  name: l.name,
  category: 'تابلوهای تبلیغاتی',
  x: l.x,
  y: l.y,
  address: l.address,
  detail: `${l.type} · ${l.size} · ${faPrice(l.pricePerDay)} تومان در روز`,
}))

export default function CityMapPage() {
  const [query, setQuery] = useState('')
  const [showFacilities, setShowFacilities] = useState(true)
  const [showBanners, setShowBanners] = useState(true)
  const [showGreen, setShowGreen] = useState(true)
  const [selection, setSelection] = useState({ kind: 'point', item: cityFacilities[0] })

  const points = useMemo(() => {
    const all = [
      ...(showFacilities ? cityFacilities : []),
      ...(showBanners ? bannerPoints : []),
    ]
    const q = query.trim()
    return q ? all.filter((p) => `${p.name} ${p.category} ${p.address || ''}`.includes(q)) : all
  }, [query, showFacilities, showBanners])

  const selectedPoint = selection.kind === 'point' ? selection.item : null
  const selectedStreet = selection.kind === 'street' ? selection.item : null

  const selectPoint = (point) => setSelection({ kind: 'point', item: point })
  const selectStreet = (name) => {
    const street = streets.find((s) => s.name === name)
    if (street) setSelection({ kind: 'street', item: street })
  }

  return (
    <>
      <PageHero
        title="نقشه جامع شهر مهریز"
        text="نمایش شماتیک معابر، مراکز شهرداری، فضاهای سبز و تابلوهای تبلیغاتی شهر؛ نقطه موردنظر را انتخاب کنید تا مشخصات آن نمایش داده شود."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'نقشه جامع شهر' }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-4 mb-3">
            <div className="stat"><div className="num">{faNum(streets.length)}</div><div className="lbl">معبر ثبت‌شده در نقشه</div></div>
            <div className="stat"><div className="num">{faNum(cityFacilities.length)}</div><div className="lbl">مرکز و فضای شهری</div></div>
            <div className="stat"><div className="num">{faNum(bannerLocations.length)}</div><div className="lbl">تابلو و بیلبورد تبلیغاتی</div></div>
            <div className="stat"><div className="num">۲</div><div className="lbl">میدان اصلی شهر</div></div>
          </div>

          <div className="filter-bar">
            <div className="search-box">
              <Icon name="search" size={19} />
              <input
                type="search"
                placeholder="جست‌وجوی مرکز، بوستان یا تابلو..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="جست‌وجو در نقشه شهر"
              />
            </div>
            <div className="filter-group" role="group" aria-label="لایه‌های نقشه">
              <button type="button" className={'filter-btn' + (showFacilities ? ' active' : '')} onClick={() => setShowFacilities((v) => !v)} aria-pressed={showFacilities}>مراکز شهری</button>
              <button type="button" className={'filter-btn' + (showBanners ? ' active' : '')} onClick={() => setShowBanners((v) => !v)} aria-pressed={showBanners}>تابلوهای تبلیغاتی</button>
              <button type="button" className={'filter-btn' + (showGreen ? ' active' : '')} onClick={() => setShowGreen((v) => !v)} aria-pressed={showGreen}>فضای سبز</button>
            </div>
          </div>

          <div className="city-map-layout">
            <div className="map-wrap">
              <CityMap
                points={points}
                selectedPointId={selectedPoint?.id}
                onSelectPoint={selectPoint}
                selectedStreet={selectedStreet?.name}
                onSelectStreet={selectStreet}
                showGreen={showGreen}
                showSelectList={false}
              />
              <p className="map-note">
                <Icon name="info" size={16} /> این نقشه در قالب نمایشی پورتال به‌صورت شماتیک تنظیم شده است؛ روی معابر و نقاط کلیک کنید یا از دکمه‌های انتخاب زیر نقشه استفاده نمایید.
              </p>
            </div>

            <aside className="detail-panel map-detail-panel" aria-live="polite">
              {selectedStreet ? (
                <>
                  <span className="badge">{selectedStreet.type}</span>
                  <h2>{selectedStreet.name}</h2>
                  <div className="price-row"><span>وضعیت نام‌گذاری</span><StatusBadge status={selectedStreet.status} /></div>
                  <div className="price-row"><span>تاریخ تصویب</span><span>{selectedStreet.date}</span></div>
                  <p className="text-muted mt-2">برای مشاهده همه معابر یا ثبت پیشنهاد نام‌گذاری، به بخش نام‌گذاری معابر مراجعه کنید.</p>
                  <Link to="/street-naming" className="btn btn-primary btn-sm mt-2">
                    مشاهده در نام‌گذاری معابر <Icon name="arrowLeft" />
                  </Link>
                </>
              ) : selectedPoint ? (
                <>
                  <span className="badge">{selectedPoint.category}</span>
                  <h2>{selectedPoint.name}</h2>
                  {selectedPoint.address && (
                    <p className="text-muted"><Icon name="pin" size={16} /> {selectedPoint.address}</p>
                  )}
                  {selectedPoint.detail && <p className="mt-1">{selectedPoint.detail}</p>}
                  {selectedPoint.category === 'تابلوهای تبلیغاتی' ? (
                    <Link to="/citizen-login?next=%2Fcitizen%2Fbanners" className="btn btn-primary btn-sm mt-2">
                      مشاهده و رزرو تابلو <Icon name="arrowLeft" />
                    </Link>
                  ) : (
                    <Link to={selectedPoint.id.includes('council') ? '/council' : '/about'} className="btn btn-ghost btn-sm mt-2">
                      اطلاعات بیشتر <Icon name="arrowLeft" />
                    </Link>
                  )}
                </>
              ) : (
                <p className="text-muted">نقطه‌ای را روی نقشه انتخاب کنید.</p>
              )}
            </aside>
          </div>

          <div className="mt-4">
            <Callout icon="map" title="نقشه قالب پورتال">
              این بخش نمایش شماتیک و تعاملی شهر است و بدون هیچ سرویس خارجی یا بک‌اند اجرا می‌شود. در نسخه نهایی می‌تواند به نقشه پایه شهرداری متصل شود.
            </Callout>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>نقاط شهری و تابلوهای تبلیغاتی</h2>
            <p>با انتخاب هر ردیف، نقطه متناظر روی نقشه مشخص می‌شود.</p>
          </div>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>نام</th><th>دسته</th><th>نشانی / توضیح</th><th>اقدام</th></tr></thead>
              <tbody>
                {points.map((point) => (
                  <tr key={point.id} onClick={() => selectPoint(point)} style={{ cursor: 'pointer', background: selectedPoint?.id === point.id ? 'var(--primary-50)' : undefined }}>
                    <td><strong>{point.name}</strong></td>
                    <td><span className="badge">{point.category}</span></td>
                    <td className="muted">{point.address || point.detail}</td>
                    <td>
                      {point.category === 'تابلوهای تبلیغاتی' ? (
                        <Link to="/citizen-login?next=%2Fcitizen%2Fbanners" className="dl-link" onClick={(e) => e.stopPropagation()}>
                          رزرو تابلو <Icon name="arrowLeft" size={15} />
                        </Link>
                      ) : (
                        <span className="dl-link">نمایش روی نقشه</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {points.length === 0 && (
            <div className="card mt-2" style={{ padding: 28, textAlign: 'center' }}>
              <p className="text-muted" style={{ fontWeight: 600 }}>نقطه‌ای با این مشخصات روی نقشه یافت نشد.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
