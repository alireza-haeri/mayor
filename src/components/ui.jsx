import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icons.jsx'

// تبدیل عدد به ارقام فارسی
export const faNum = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])

// قالب‌بندی قیمت با جداکننده هزارگان و ارقام فارسی
export const faPrice = (n) => faNum(Number(n).toLocaleString('en-US').replace(/,/g, '٬'))

// نگاشت متن وضعیت به کلاس رنگی
const statusClass = {
  'باز': 'open',
  'بسته': 'closed',
  'در انتظار تأیید ارشاد': 'pending',
  'تأیید شده': 'approved',
  'پرداخت شده': 'paid',
  'نصب شده': 'installed',
  'پاسخ داده شد': 'approved',
  'در حال بررسی': 'progress',
  'ارجاع به واحد': 'progress',
  'نام‌گذاری شده': 'approved',
  'پیشنهاد جدید': 'pending',
  'پرداخت نشده': 'pending',
  'سررسید شده': 'pending',
  'در انتظار پرداخت': 'pending',
  'در انتظار بررسی': 'pending',
  'در حال صدور': 'progress',
  'صادر شده': 'approved',
  'مجاز': 'approved',
  'محدودیت ساخت': 'rejected',
  'فعال': 'open',
  'باز است': 'open',
}

export function StatusBadge({ status }) {
  return <span className={'status ' + (statusClass[status] || 'closed')}>{status}</span>
}

// مراحل فرایند (مثلاً رزرو بنر: رزرو → تأیید ارشاد → پرداخت → نصب)
export function Stepper({ steps }) {
  return (
    <div className="steps">
      {steps.map((s, i) => (
        <div className="step" key={i}>
          <span className="num">{faNum(i + 1)}</span>
          <strong>{s.title}</strong>
          <span>{s.text}</span>
        </div>
      ))}
    </div>
  )
}

// سرتیتر بخش
export function SectionHeading({ title, text, center, link }) {
  return (
    <div className={'section-head' + (center ? ' center' : '')}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {link && (
        <Link to={link.to} className="link-more mt-1">
          {link.label} <Icon name="arrowLeft" />
        </Link>
      )}
    </div>
  )
}

// هیرو صفحات داخلی — ساده، روی زمینه روشن، مسیر بالای عنوان
export function PageHero({ title, text, crumb }) {
  return (
    <div className="page-hero">
      <div className="container">
        {crumb && (
          <nav className="breadcrumb" aria-label="مسیر">
            {crumb.map((it, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {it.to ? <Link to={it.to}>{it.label}</Link> : <span>{it.label}</span>}
                {i < crumb.length - 1 && <span className="sep">/</span>}
              </span>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  )
}

// کارت خبر
export function NewsCard({ item, to }) {
  const detailTo = to || `/news/${item.id}`
  return (
    <article className="card">
      <div className="card-media">
        <span className="badge">{item.cat}</span>
        <Link to={detailTo} aria-label={`مشاهده جزئیات خبر: ${item.title}`}>
          <img src={item.img} alt={item.title} loading="lazy" />
        </Link>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span><Icon name="calendar" size={15} /> {item.date}</span>
          <span><Icon name="eye" size={15} /> {item.views}</span>
        </div>
        <h3 className="card-title">
          <Link to={detailTo}>{item.title}</Link>
        </h3>
        <p className="card-excerpt">{item.excerpt}</p>
        <div className="card-foot">
          <Link to={detailTo} className="link-more">ادامه مطلب <Icon name="arrowLeft" /></Link>
        </div>
      </div>
    </article>
  )
}

// گالری تصویری با لایت‌باکس — نمایش بزرگ تصویر، توضیح، اطلاعات و جابه‌جایی با کلیدهای جهت‌دار
export function GalleryGrid({ items, featuredFirst = false }) {
  const [index, setIndex] = useState(null)

  useEffect(() => {
    if (index === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowLeft') setIndex((i) => (i + 1) % items.length)
      if (e.key === 'ArrowRight') setIndex((i) => (i - 1 + items.length) % items.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, items.length])

  const current = index !== null ? items[index] : null

  return (
    <>
      <div className="gallery-grid">
        {items.map((g, i) => (
          <button
            key={g.id || g.src + i}
            type="button"
            className={'gallery-item' + (featuredFirst && i === 0 ? ' gal-feature' : '')}
            onClick={() => setIndex(i)}
            aria-label={`نمایش بزرگ تصویر: ${g.title}`}
          >
            <img src={g.src} alt={g.title} loading="lazy" />
            <span className="gallery-item-label">{g.title}</span>
          </button>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`تصویر ${current.title}`}
          onClick={() => setIndex(null)}
        >
          <button type="button" className="lightbox-close" onClick={() => setIndex(null)} aria-label="بستن گالری">
            <Icon name="close" />
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + items.length) % items.length) }}
            aria-label="تصویر قبلی"
          >
            <Icon name="arrowRight" />
          </button>
          <figure className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.title} />
            <figcaption>
              <strong>{current.title}</strong>
              <span>
                {[current.cat, current.date, current.location].filter(Boolean).join(' · ')}
              </span>
              {current.desc && <p>{current.desc}</p>}
              <small>{faNum(index + 1)} از {faNum(items.length)}</small>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % items.length) }}
            aria-label="تصویر بعدی"
          >
            <Icon name="arrowLeft" />
          </button>
        </div>
      )}
    </>
  )
}

// فهرست مشخصات صفحه جزئیات
export function FactList({ items }) {
  return (
    <dl className="detail-facts">
      {items.map((item) => (
        <div className="detail-fact" key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

// جدول آگهی‌ها — عنوان، واحد، تاریخ انتشار، مهلت، وضعیت، دانلود
export function AnnouncementTable({ items }) {
  const sorted = [...items].sort(
    (a, b) => (a.status === 'باز' ? 0 : 1) - (b.status === 'باز' ? 0 : 1)
  )
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            <th>عنوان آگهی</th>
            <th>واحد</th>
            <th>تاریخ انتشار</th>
            <th>مهلت</th>
            <th>وضعیت</th>
            <th>دانلود</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((a) => (
            <tr key={a.id} className={a.status === 'بسته' ? 'is-closed' : ''}>
              <td>
                <Link to={`/announcements/${a.id}`} className="ann-title" aria-label={`مشاهده جزئیات آگهی: ${a.title}`}>
                  {a.title}
                </Link>
                <div className="code-text">کد {a.code}</div>
              </td>
              <td>{a.org}</td>
              <td className="muted">{a.date}</td>
              <td>
                <span className="deadline">
                  <Icon name="clock" size={15} /> {a.deadline}
                </span>
              </td>
              <td>
                <span className={'status ' + (a.status === 'باز' ? 'open' : 'closed')}>
                  {a.status}
                </span>
              </td>
              <td>
                <a href="#" className="dl-link" onClick={(e) => e.preventDefault()}>
                  <Icon name="download" size={15} /> {a.file} · {a.size}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// کارت شخص (مسئولین)
export function PersonCard({ person, featured, to }) {
  const photo = (
    <>
      <div className="person-photo"><Icon name="user" /></div>
    </>
  )
  return (
    <article className="person">
      {to ? (
        <Link to={to} aria-label={`مشاهده پروفایل ${person.name}`} className="person-photo-link">{photo}</Link>
      ) : photo}
      <div className="person-body">
        <strong>{to ? <Link to={to}>{person.name}</Link> : person.name}</strong>
        <div className="role">{person.role}</div>
        {person.org && <div className="org">{person.org}</div>}
        {person.period && <div className="org">دوره مسئولیت: {person.period}</div>}
        {featured && person.bio && <p className="text-muted" style={{ marginTop: 10, fontSize: '.95rem' }}>{person.bio}</p>}
        {to && (
          <Link to={to} className="link-more person-more mt-1">
            مشاهده پروفایل <Icon name="arrowLeft" size={17} />
          </Link>
        )}
      </div>
    </article>
  )
}

// کارت آمار
export function StatCard({ stat }) {
  return (
    <div className="stat">
      <div className="num">{stat.num}</div>
      <div className="lbl">{stat.label}</div>
    </div>
  )
}

// کارت اطلاعاتی
export function InfoCard({ icon, title, text }) {
  return (
    <div className="info-card">
      <span className="ic"><Icon name={icon} /></span>
      <div><strong>{title}</strong><span>{text}</span></div>
    </div>
  )
}

// کادر تاکید
export function Callout({ icon = 'info', title, children }) {
  return (
    <div className="callout">
      <span className="ic"><Icon name={icon} /></span>
      <div><strong>{title}</strong><p>{children}</p></div>
    </div>
  )
}

// تب‌ها — ساده با خط زیر تب فعال و شمارش فارسی
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.key}
          role="tab"
          aria-selected={active === t.key}
          className={'tab' + (active === t.key ? ' active' : '')}
          onClick={() => onChange(t.key)}
        >
          {t.label}
          {typeof t.count === 'number' && <span className="count">({faNum(t.count)})</span>}
        </button>
      ))}
    </div>
  )
}
