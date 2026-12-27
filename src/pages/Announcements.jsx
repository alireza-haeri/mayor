import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, AnnouncementTable, Tabs, Callout } from '../components/ui.jsx'
import { announcements } from '../data/demoData.js'

const statusFilters = [
  { key: 'all', label: 'همه' },
  { key: 'باز', label: 'باز' },
  { key: 'بسته', label: 'بسته' },
]

export default function Announcements() {
  const [tab, setTab] = useState('tenders')
  const [status, setStatus] = useState('all')
  const [query, setQuery] = useState('')

  const tabs = [
    { key: 'tenders', label: 'مناقصه', count: announcements.tenders.length },
    { key: 'auctions', label: 'مزایده', count: announcements.auctions.length },
    { key: 'calls', label: 'فراخوان', count: announcements.calls.length },
  ]

  const list = useMemo(() => {
    let items = announcements[tab]
    if (status !== 'all') items = items.filter((a) => a.status === status)
    if (query.trim()) items = items.filter((a) => a.title.includes(query.trim()))
    return items
  }, [tab, status, query])

  return (
    <>
      <PageHero
        title="مناقصه، مزایده و فراخوان‌های شهرداری"
        text="آگهی‌های رسمی شهرداری مهریز را به‌موقع دریافت و مستندات را دانلود کنید."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'آگهی‌ها' }]}
      />

      <section className="section">
        <div className="container">
          <Tabs tabs={tabs} active={tab} onChange={setTab} />

          <div className="filter-bar">
            <div className="search-box">
              <Icon name="search" size={19} />
              <input
                type="search"
                placeholder="جست‌وجو در عنوان آگهی‌ها..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="جست‌وجو در آگهی‌ها"
              />
            </div>
            <div className="filter-group" role="group" aria-label="فیلتر وضعیت">
              {statusFilters.map((f) => (
                <button
                  key={f.key}
                  className={'filter-btn' + (status === f.key ? ' active' : '')}
                  onClick={() => setStatus(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {list.length > 0 ? (
            <AnnouncementTable items={list} />
          ) : (
            <div className="card" style={{ padding: 36, textAlign: 'center' }}>
              <p className="text-muted" style={{ fontWeight: 600 }}>آگهی‌ای با این مشخصات یافت نشد.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Callout icon="megaphone" title="سامانه ۱۳۷ — دریچه‌ای به شهرداری">
            ثبت درخواست‌های عمومی، پیشنهادها و انتقادها در کمتر از یک دقیقه. درخواست خود را ثبت کنید و با کد رهگیری از وضعیت آن باخبر شوید.
            <div className="mt-2">
              <Link to="/citizen-login?next=%2Fcitizen%2Frequests%2Fnew" className="btn btn-primary btn-sm">ثبت درخواست در ۱۳۷ <Icon name="arrowLeft" /></Link>
            </div>
          </Callout>
        </div>
      </section>
    </>
  )
}
