import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, FactList, StatusBadge } from '../components/ui.jsx'
import { announcements, announcementTypes } from '../data/demoData.js'
import NotFound from './NotFound.jsx'

const allAnnouncements = Object.entries(announcements).flatMap(([key, items]) =>
  items.map((item) => ({ ...item, type: announcementTypes[key], typeKey: key }))
)

export default function AnnouncementDetail() {
  const { id } = useParams()
  const item = allAnnouncements.find((a) => a.id === id)

  useEffect(() => {
    if (item) document.title = `${item.title} | شهرداری مهریز`
    return () => { document.title = 'شهرداری مهریز | پورتال رسمی' }
  }, [item])

  if (!item) return <NotFound />

  const related = allAnnouncements
    .filter((a) => a.id !== item.id && a.type === item.type)
    .concat(allAnnouncements.filter((a) => a.id !== item.id && a.type !== item.type))
    .slice(0, 3)

  const summary = item.summary || `${item.title} از سوی ${item.org} منتشر شده است. متقاضیان می‌توانند اسناد و شرایط کامل را در این صفحه مشاهده و در مهلت مقرر پیشنهاد خود را ارائه کنند.`
  const conditions = item.conditions?.length ? item.conditions : [
    'مطالعه کامل اسناد و شرایط مندرج در فایل پیوست',
    'ارائه پیشنهاد در مهلت مقرر و به‌صورت کامل',
    'ارائه تضمین‌ها و مدارک خواسته‌شده در اسناد',
  ]

  return (
    <>
      <PageHero
        title="جزئیات آگهی"
        text="مشخصات کامل آگهی، مهلت ارائه پیشنهاد و اسناد مرتبط"
        crumb={[
          { label: 'خانه', to: '/' },
          { label: 'آگهی‌ها', to: '/announcements' },
          { label: item.type },
          { label: `کد ${item.code}` },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <article className="article-card">
              <div className="article-body article-body--detail">
                <div className="detail-title-row">
                  <span className="badge">{item.type}</span>
                  <StatusBadge status={item.status} />
                </div>
                <h1>{item.title}</h1>
                <p className="article-lead">{summary}</p>

                <div className="deadline-box">
                  <span>مهلت نهایی ارائه پیشنهاد</span>
                  <strong><Icon name="clock" size={20} /> {item.deadline}</strong>
                  <small>پس از پایان مهلت، وضعیت آگهی به «بسته» تغییر می‌کند.</small>
                </div>

                <h2>شرایط شرکت</h2>
                <ul className="check-list">
                  {conditions.map((condition) => (
                    <li key={condition}><Icon name="check" size={18} /> <span>{condition}</span></li>
                  ))}
                </ul>

                <h2>اسناد و مدارک</h2>
                <div className="document-row">
                  <span className="ic"><Icon name="doc" /></span>
                  <div>
                    <strong>اسناد {item.type} — کد {item.code}</strong>
                    <span>{item.file} · {item.size}</span>
                  </div>
                  <a
                    href="#"
                    className="dl-link"
                    onClick={(e) => e.preventDefault()}
                    aria-label={`دانلود اسناد آگهی ${item.title}`}
                  >
                    <Icon name="download" size={16} /> دانلود
                  </a>
                </div>
                <p className="text-muted demo-note">در این قالب، لینک دانلود نمایشی است و فایل واقعی در مرحله اتصال سامانه قرار می‌گیرد.</p>

                <div className="article-actions">
                  <Link to="/announcements" className="btn btn-ghost btn-sm">
                    <Icon name="arrowRight" /> بازگشت به آگهی‌ها
                  </Link>
                  <Link to="/citizen-login?next=%2Fcitizen%2Frequests%2Fnew" className="btn btn-primary btn-sm">
                    ثبت پرسش در سامانه ۱۳۷ <Icon name="arrowLeft" />
                  </Link>
                </div>
              </div>
            </article>

            <aside className="detail-sidebar">
              <div className="detail-panel">
                <h2>مشخصات آگهی</h2>
                <FactList
                  items={[
                    { label: 'نوع', value: item.type },
                    { label: 'کد آگهی', value: item.code },
                    { label: 'واحد منتشرکننده', value: item.org },
                    { label: 'تاریخ انتشار', value: item.date },
                    { label: 'مهلت', value: item.deadline },
                    { label: 'وضعیت', value: <StatusBadge status={item.status} /> },
                  ]}
                />
              </div>

              <div className="detail-panel">
                <h2>آگهی‌های مرتبط</h2>
                <div className="related-text-list">
                  {related.map((a) => (
                    <Link key={a.id} to={`/announcements/${a.id}`} className="related-text-item">
                      <strong>{a.title}</strong>
                      <span>{a.type} · مهلت {a.deadline}</span>
                      <span className={'status ' + (a.status === 'باز' ? 'open' : 'closed')}>{a.status}</span>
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
