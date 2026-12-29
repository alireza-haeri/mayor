import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'
import { StatusBadge, faNum } from '../../components/ui.jsx'
import { buildCitizenActivities } from './citizenData.js'

const filters = [
  { key: 'all', label: 'همه' },
  { key: 'بیل', label: 'قبض‌ها' },
  { key: 'request', label: 'درخواست‌ها و پرونده‌ها' },
]

export default function CitizenNotifications() {
  const [filter, setFilter] = useState('all')
  const activities = useMemo(() => buildCitizenActivities(), [])

  const filtered = activities.filter((activity) => {
    if (filter === 'all') return true
    if (filter === 'بیل') return activity.type.includes('عوارض')
    return !activity.type.includes('عوارض')
  })

  return (
    <div className="citizen-page fade-up">
      <section className="citizen-page-head">
        <div>
          <span className="badge"><Icon name="bell" size={15} /> مرکز پیگیری شهروند</span>
          <h1>فعالیت‌ها و اعلان‌ها</h1>
          <p>آخرین وضعیت درخواست‌ها، قبض‌ها، پرونده‌های شهرسازی و رزروهای شما در یک فهرست واحد.</p>
        </div>
        <span className="citizen-count-pill">{faNum(filtered.length)} مورد</span>
      </section>

      <div className="citizen-toolbar">
        <div className="filter-group" role="group" aria-label="فیلتر فعالیت‌ها">
          {filters.map((item) => (
            <button key={item.key} type="button" className={'filter-btn' + (filter === item.key ? ' active' : '')} onClick={() => setFilter(item.key)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <section className="citizen-panel-card citizen-notifications-card">
        <div className="citizen-activity-list citizen-activity-list--full">
          {filtered.map((activity) => (
            <Link key={activity.id} to={activity.to} className="citizen-activity">
              <span className="citizen-activity-icon"><Icon name={activity.icon} /></span>
              <span className="citizen-activity-main">
                <strong>{activity.title}</strong>
                <small>{activity.type} · {activity.meta}</small>
              </span>
              <StatusBadge status={activity.status} />
              <Icon name="arrowLeft" size={17} className="citizen-activity-arrow" />
            </Link>
          ))}
          {filtered.length === 0 && <p className="text-muted">موردی در این دسته وجود ندارد.</p>}
        </div>
      </section>
    </div>
  )
}
