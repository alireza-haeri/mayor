import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import CityMap from '../components/CityMap.jsx'
import { PageHero, FactList, StatusBadge, Callout, faNum } from '../components/ui.jsx'
import { marketStalls } from '../data/demoData.js'
import NotFound from './NotFound.jsx'

const categories = ['همه', ...Array.from(new Set(marketStalls.map((s) => s.category)))]

export default function DayNightMarket() {
  const [cat, setCat] = useState('همه')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => marketStalls.filter((s) => {
    const matchesCat = cat === 'همه' || s.category === cat
    const q = query.trim()
    const matchesQuery = !q || `${s.name} ${s.category} ${s.manager} ${s.location} ${s.products.join(' ')}`.includes(q)
    return matchesCat && matchesQuery
  }), [cat, query])

  return (
    <>
      <PageHero
        title="روز و شب بازار مهریز"
        text="غرفه‌ها و خدمات بازار روز و شب شهر را ببینید، بر اساس دسته جست‌وجو کنید و موقعیت هر غرفه را روی نقشه مشاهده نمایید."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'خدمات الکترونیک', to: '/citizen-portal' }, { label: 'روز و شب بازار' }]}
      />

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="grid grid-3">
            <div className="stat"><div className="num">{faNum(marketStalls.length)}</div><div className="lbl">غرفه و خدمت فعال در قالب نمایشی</div></div>
            <div className="stat"><div className="num">{faNum(categories.length - 1)}</div><div className="lbl">دسته‌بندی بازار</div></div>
            <div className="stat"><div className="num">۷ تا ۲۲</div><div className="lbl">بازه فعالیت غرفه‌های نمونه</div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="search-box">
              <Icon name="search" size={19} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جست‌وجوی غرفه، محصول یا خدمت..."
                aria-label="جست‌وجو در بازار روز و شب"
              />
            </div>
            <div className="filter-group" role="group" aria-label="دسته‌بندی بازار">
              {categories.map((c) => (
                <button key={c} type="button" className={'filter-btn' + (cat === c ? ' active' : '')} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {filtered.length ? (
            <div className="grid grid-3 fade-up" key={`${cat}-${query}`}>
              {filtered.map((stall) => (
                <article className="card market-card" key={stall.id}>
                  <div className="card-media">
                    <span className="badge">{stall.category}</span>
                    <Link to={`/day-night-market/${stall.id}`} aria-label={`مشاهده جزئیات ${stall.name}`}>
                      <img src={stall.img} alt={stall.name} loading="lazy" />
                    </Link>
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      <span><Icon name="clock" size={15} /> {stall.hours}</span>
                      <StatusBadge status={stall.status} />
                    </div>
                    <h3 className="card-title"><Link to={`/day-night-market/${stall.id}`}>{stall.name}</Link></h3>
                    <p className="card-excerpt">{stall.desc}</p>
                    <div className="market-meta">
                      <span><Icon name="pin" size={15} /> {stall.location}</span>
                      <span><Icon name="phone" size={15} /> {stall.phone}</span>
                    </div>
                    <div className="tag-list">
                      {stall.products.slice(0, 3).map((p) => <span className="badge" key={p}>{p}</span>)}
                    </div>
                    <div className="card-foot">
                      <Link to={`/day-night-market/${stall.id}`} className="link-more">
                        مشاهده غرفه و موقعیت <Icon name="arrowLeft" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="card" style={{ padding: 36, textAlign: 'center' }}>
              <p className="text-muted" style={{ fontWeight: 700 }}>غرفه‌ای با این مشخصات در داده نمایشی یافت نشد.</p>
            </div>
          )}

          <div className="grid grid-3 mt-4">
            <div className="detail-panel"><h2>بازار روز</h2><p className="text-muted">عرضه محصولات باغی و روزانه شهر، معمولاً از صبح تا پایان روز در میدان میوه و تره‌بار.</p></div>
            <div className="detail-panel"><h2>بازار شب</h2><p className="text-muted">غرفه‌های فرهنگی، صنایع‌دستی و خدمات خانواده در بوستان و فرهنگ‌سراهای شهر.</p></div>
            <div className="detail-panel"><h2>قوانین غرفه‌داران</h2><p className="text-muted">رعایت قیمت‌گذاری شفاف، بهداشت فردی و جمع‌آوری پسماند در پایان هر روز الزامی است.</p></div>
          </div>
        </div>
      </section>
    </>
  )
}

export function MarketStallDetail() {
  const { id } = useParams()
  const stall = marketStalls.find((s) => s.id === id)
  if (!stall) return <NotFound />

  const related = marketStalls.filter((s) => s.id !== stall.id && s.category === stall.category)
    .concat(marketStalls.filter((s) => s.id !== stall.id && s.category !== stall.category))
    .slice(0, 3)

  const point = {
    id: `market-${stall.id}`,
    name: stall.name,
    category: 'بازار روز و شب',
    x: stall.x,
    y: stall.y,
    address: stall.location,
    detail: `${stall.category} · ${stall.hours}`,
  }

  return (
    <>
      <PageHero
        title="جزئیات غرفه بازار"
        text="مشخصات غرفه، محصولات، ساعات فعالیت و موقعیت روی نقشه شهر"
        crumb={[
          { label: 'خانه', to: '/' },
          { label: 'روز و شب بازار', to: '/day-night-market' },
          { label: stall.name },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <article className="article-card">
              <div className="article-media">
                <span className="badge">{stall.category}</span>
                <img src={stall.img} alt={stall.name} />
              </div>
              <div className="article-body article-body--detail">
                <h1>{stall.name}</h1>
                <p className="article-lead">{stall.desc}</p>
                <h2 className="mt-3">محصولات و خدمات</h2>
                <ul className="check-list">
                  {stall.products.map((p) => (
                    <li key={p}><Icon name="check" size={18} /><span>{p}</span></li>
                  ))}
                </ul>
                <h2 className="mt-3">موقعیت غرفه روی نقشه</h2>
                <div className="map-wrap mt-2">
                  <CityMap points={[point]} selectedPointId={point.id} showSelectList={false} />
                </div>
                <div className="article-actions">
                  <Link to="/day-night-market" className="btn btn-ghost btn-sm">
                    <Icon name="arrowRight" /> بازگشت به بازار
                  </Link>
                  <Link to="/city-map" className="btn btn-primary btn-sm">
                    <Icon name="map" /> مشاهده در نقشه جامع شهر
                  </Link>
                </div>
              </div>
            </article>

            <aside className="detail-sidebar">
              <div className="detail-panel">
                <h2>مشخصات غرفه</h2>
                <FactList items={[
                  { label: 'نام غرفه', value: stall.name },
                  { label: 'دسته', value: stall.category },
                  { label: 'بهره‌بردار', value: stall.manager },
                  { label: 'موقعیت', value: stall.location },
                  { label: 'ساعات فعالیت', value: stall.hours },
                  { label: 'تلفن', value: stall.phone },
                  { label: 'وضعیت', value: <StatusBadge status={stall.status} /> },
                ]} />
              </div>
              <Callout icon="info" title="اطلاعات نمایشی">
                این غرفه و شماره تماس آن برای تکمیل قالب پورتال تنظیم شده‌اند و در نسخه واقعی از سامانه بازار به‌روزرسانی می‌شوند.
              </Callout>
              <div className="detail-panel">
                <h2>غرفه‌های مرتبط</h2>
                <div className="related-text-list">
                  {related.map((s) => (
                    <Link key={s.id} to={`/day-night-market/${s.id}`} className="related-text-item">
                      <strong>{s.name}</strong>
                      <span>{s.category} · {s.location}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
