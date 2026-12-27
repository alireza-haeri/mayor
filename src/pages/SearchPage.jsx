import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, faNum } from '../components/ui.jsx'
import {
  news,
  announcements,
  announcementTypes,
  council,
  streets,
  bannerLocations,
  officials,
  services,
  eServices,
  usefulLinks,
  vehicles,
  properties,
  permitRequests,
  zoningParcels,
  marketStalls,
} from '../data/demoData.js'
import { citizenLoginUrl } from './citizen/citizenSession.js'

function normalize(value = '') {
  return String(value)
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/‌/g, ' ')
    .trim()
}

const allAnnouncements = Object.entries(announcements).flatMap(([key, items]) =>
  items.map((item) => ({ ...item, type: announcementTypes[key] }))
)

const people = [
  { ...officials.mayor, to: '/about/people/mayor' },
  ...officials.deputies.map((p) => ({ ...p, to: `/about/people/${p.id}` })),
  ...officials.formerMayors.map((p) => ({ ...p, to: `/about/people/${p.id}` })),
  ...council.members.map((p) => ({ ...p, to: `/council/members/${p.id}` })),
]

const index = [
  ...news.map((n) => ({ type: 'خبر', title: n.title, text: n.excerpt, to: `/news/${n.id}`, meta: `${n.cat} · ${n.date}` })),
  ...allAnnouncements.map((a) => ({ type: 'آگهی', title: a.title, text: `${a.org} · کد ${a.code}`, to: `/announcements/${a.id}`, meta: `${a.type} · مهلت ${a.deadline}` })),
  ...council.decisions.map((d) => ({ type: 'مصوبه شورا', title: d.title, text: d.summary || d.cat, to: `/council/decisions/${d.id}`, meta: `${d.code} · ${d.date}` })),
  ...council.laws.map((l) => ({ type: 'سند و قانون', title: l.title, text: l.summary || l.ref, to: `/council/laws/${l.id}`, meta: `${l.cat} · ${l.ref}` })),
  ...streets.map((s) => ({ type: 'معبر', title: s.name, text: `${s.type} · ${s.status}`, to: '/street-naming', meta: `تاریخ تصویب: ${s.date}` })),
  ...bannerLocations.map((l) => ({ type: 'تابلو تبلیغاتی', title: l.name, text: `${l.type} · ${l.size} · ${l.address}`, to: citizenLoginUrl('/citizen/banners'), meta: `کد ${l.id}` })),
  ...people.map((p) => ({ type: 'مسئولین', title: p.name, text: `${p.role} · ${p.org || ''}`, to: p.to, meta: p.period || 'پروفایل' })),
  ...vehicles.map((v) => ({ type: 'عوارض خودرو', title: `عوارض خودرو ${v.plate}`, text: `${v.owner} · ${v.type} · مدل ${v.model}`, to: citizenLoginUrl('/citizen/bills/car'), meta: `${v.bills.length.toLocaleString('fa-IR')} قبض نمایشی` })),
  ...properties.map((p) => ({ type: 'عوارض ملک', title: `قبض ملک ${p.renewalCode}`, text: `${p.address} · ${p.usage}`, to: citizenLoginUrl('/citizen/bills/property'), meta: `مساحت ${p.area} مترمربع` })),
  ...permitRequests.map((r) => ({ type: 'شهرسازی', title: `${r.type} ${r.code}`, text: `${r.applicant} · ${r.address}`, to: citizenLoginUrl('/citizen/permits'), meta: `${r.status} · ${r.date}` })),
  ...zoningParcels.map((z) => ({ type: 'استعلام ملک', title: z.name, text: `${z.address} · ${z.usage}`, to: citizenLoginUrl('/citizen/permits'), meta: z.permit })),
  ...marketStalls.map((s) => ({ type: 'روز و شب بازار', title: s.name, text: `${s.category} · ${s.location} · ${s.products.join('، ')}`, to: `/day-night-market/${s.id}`, meta: `${s.hours} · ${s.status}` })),
  ...services.map((s) => ({ type: 'خدمات شهرداری', title: s.label, text: 'خدمت و واحد شهرداری مهریز', to: s.to, meta: 'خدمات شهرداری' })),
  ...eServices.map((s) => ({ type: 'خدمات الکترونیک', title: s.label, text: 'سامانه آنلاین شهرداری مهریز', to: s.to, meta: 'خدمات الکترونیک' })),
  ...usefulLinks.map((l) => ({ type: 'لینک مفید', title: l.label, text: l.url, to: l.url, external: l.url.startsWith('http'), meta: 'پیوند مرتبط' })),
]

const suggestions = ['انار', 'مناقصه', 'عوارض خودرو', 'عوارض ملک', 'پروانه ساختمانی', 'بوستان خانواده', 'روز و شب بازار']

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [value, setValue] = useState(params.get('q') || '')
  const query = params.get('q') || ''

  const results = useMemo(() => {
    const q = normalize(query)
    if (!q) return []
    return index.filter((item) => normalize(`${item.title} ${item.text} ${item.meta} ${item.type}`).includes(q))
  }, [query])

  const submit = (e) => {
    e.preventDefault()
    const q = value.trim()
    setParams(q ? { q } : {})
  }

  return (
    <>
      <PageHero
        title="جست‌وجو در پورتال"
        text="در خبرها، آگهی‌ها، مصوبات شورا، معابر، تابلوهای تبلیغاتی و خدمات شهرداری جست‌وجو کنید."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'جست‌وجو' }]}
      />

      <section className="section">
        <div className="container search-container">
          <form className="site-search" onSubmit={submit} role="search">
            <Icon name="search" size={22} />
            <input
              type="search"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="عبارت موردنظر را وارد کنید..."
              aria-label="جست‌وجو در پورتال شهرداری"
              autoFocus
            />
            <button type="submit" className="btn btn-primary btn-sm">جست‌وجو</button>
          </form>

          <div className="suggestion-row" aria-label="جست‌وجوهای پیشنهادی">
            <span>پیشنهادها:</span>
            {suggestions.map((term) => (
              <button key={term} type="button" className="filter-btn" onClick={() => { setValue(term); setParams({ q: term }) }}>
                {term}
              </button>
            ))}
          </div>

          {query ? (
            <>
              <h2 className="search-result-title">
                نتایج برای «{query}» <span>({faNum(results.length)} نتیجه)</span>
              </h2>
              {results.length ? (
                <div className="search-results">
                  {results.map((item, i) => (
                    <article className="search-result" key={`${item.to}-${item.title}-${i}`}>
                      <span className="badge">{item.type}</span>
                      <h3>
                        {item.external ? (
                          <a href={item.to} target="_blank" rel="noreferrer">{item.title}</a>
                        ) : (
                          <Link to={item.to}>{item.title}</Link>
                        )}
                      </h3>
                      <p>{item.text}</p>
                      <small>{item.meta}</small>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="card search-empty">
                  <Icon name="search" size={36} />
                  <strong>نتیجه‌ای یافت نشد</strong>
                  <p>املای عبارت را بررسی کنید یا واژه‌های کوتاه‌تری مانند «انار»، «آگهی» یا «شورا» را امتحان نمایید.</p>
                </div>
              )}
            </>
          ) : (
            <div className="card search-empty">
              <Icon name="search" size={36} />
              <strong>از اینجا شروع کنید</strong>
              <p>عبارت موردنظر را وارد کنید تا در محتوای نمایشی همین قالب جست‌وجو شود؛ این جست‌وجو کاملاً سمت کاربر اجرا می‌شود.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
