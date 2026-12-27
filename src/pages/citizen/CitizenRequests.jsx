import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'
import { StatusBadge, faNum } from '../../components/ui.jsx'
import { getMyRequests137 } from './citizenData.js'

const filters = [
  { key: 'all', label: 'همه درخواست‌ها' },
  { key: 'active', label: 'در حال رسیدگی' },
  { key: 'done', label: 'پاسخ داده شده' },
]

export default function CitizenRequests() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const requests = useMemo(() => getMyRequests137(), [])

  const filtered = useMemo(() => requests.filter((request) => {
    const matchesFilter = filter === 'all'
      || (filter === 'active' && request.status !== 'پاسخ داده شد')
      || (filter === 'done' && request.status === 'پاسخ داده شد')
    const q = query.trim()
    const matchesQuery = !q || `${request.code} ${request.subject} ${request.type} ${request.address}`.includes(q)
    return matchesFilter && matchesQuery
  }), [filter, query, requests])

  const activeCount = requests.filter((request) => request.status !== 'پاسخ داده شد').length
  const doneCount = requests.filter((request) => request.status === 'پاسخ داده شد').length

  return (
    <div className="citizen-page fade-up">
      <section className="citizen-page-head">
        <div>
          <span className="badge"><Icon name="bell" size={15} /> درخواست‌های شهروندی من</span>
          <h1>درخواست‌های ۱۳۷</h1>
          <p>همه درخواست‌های ثبت‌شده شما، مرحله رسیدگی و پاسخ نهایی در این بخش نمایش داده می‌شود.</p>
        </div>
        <Link to="/citizen/requests/new" className="btn btn-primary">
          <Icon name="plus" /> ثبت درخواست جدید
        </Link>
      </section>

      <section className="citizen-mini-stats" aria-label="خلاصه درخواست‌ها">
        <div><strong>{faNum(requests.length)}</strong><span>کل درخواست‌ها</span></div>
        <div><strong>{faNum(activeCount)}</strong><span>در حال رسیدگی</span></div>
        <div><strong>{faNum(doneCount)}</strong><span>پاسخ داده شده</span></div>
      </section>

      <div className="citizen-toolbar">
        <div className="filter-group" role="group" aria-label="فیلتر وضعیت درخواست">
          {filters.map((item) => (
            <button key={item.key} type="button" className={'filter-btn' + (filter === item.key ? ' active' : '')} onClick={() => setFilter(item.key)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="search-box citizen-search-box">
          <Icon name="search" size={19} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجو با کد، موضوع یا نشانی..." aria-label="جست‌وجو در درخواست‌های ۱۳۷" />
        </div>
      </div>

      {filtered.length ? (
        <section className="citizen-request-list" aria-label="فهرست درخواست‌های ۱۳۷">
          {filtered.map((request) => (
            <Link key={request.code} to={`/citizen/requests/${encodeURIComponent(request.code)}`} className="citizen-request-card">
              <span className="citizen-request-icon"><Icon name="ticket" /></span>
              <span className="citizen-request-main">
                <span className="citizen-request-top">
                  <strong>{request.subject}</strong>
                  <StatusBadge status={request.status} />
                </span>
                <span>{request.type} · <span className="code-text">{request.code}</span></span>
                <small><Icon name="pin" size={15} /> {request.address} · ثبت در {request.date}</small>
              </span>
              <span className="citizen-request-action">مشاهده جزئیات <Icon name="arrowLeft" size={17} /></span>
            </Link>
          ))}
        </section>
      ) : (
        <section className="citizen-empty">
          <span><Icon name="ticket" size={30} /></span>
          <h2>درخواستی پیدا نشد</h2>
          <p>فیلتر یا عبارت جست‌وجو را تغییر دهید، یا یک درخواست جدید ثبت کنید.</p>
          <Link to="/citizen/requests/new" className="btn btn-primary btn-sm"><Icon name="plus" /> ثبت درخواست جدید</Link>
        </section>
      )}
    </div>
  )
}
