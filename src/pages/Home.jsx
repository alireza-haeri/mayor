import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import HeroSlider from '../components/HeroSlider.jsx'
import { SectionHeading, NewsCard, AnnouncementTable, Tabs, Callout, GalleryGrid } from '../components/ui.jsx'
import { services, eServices, usefulLinks, news, announcements, transparency, council, gallery } from '../data/demoData.js'

const newsTabs = [
  { key: 'all', label: 'آخرین اخبار' },
  { key: 'خبر', label: 'خبر' },
  { key: 'گزارش', label: 'گزارش' },
  { key: 'گفتگو', label: 'گفتگو' },
  { key: 'یادداشت', label: 'یادداشت' },
]

export default function Home() {
  const [newsTab, setNewsTab] = useState('all')
  const filteredNews = newsTab === 'all' ? news.slice(0, 3) : news.filter((n) => n.cat === newsTab).slice(0, 3)
  const latestAnnouncements = [...announcements.tenders, ...announcements.auctions, ...announcements.calls].slice(0, 4)

  return (
    <>
      <HeroSlider />

      {/* خدمات شهرداری */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            center
            title="خدمات شهرداری"
            text="دسترسی سریع به واحدها و خدمات اصلی شهرداری مهریز"
          />
          <div className="services-grid">
            {services.map((s) => (
              <Link key={s.label} to={s.to} className="service-item">
                <span className="circle"><Icon name={s.icon} /></span>
                <span>{s.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* خدمات الکترونیک */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            title="خدمات الکترونیک"
            text="سامانه‌های آنلاین شهرداری برای انجام امور بدون مراجعه حضوری"
          />
          <div className="services-grid services-grid--9">
            {eServices.map((s) => (
              <Link key={s.label} to={s.to} className="service-item">
                <span className="circle"><Icon name={s.icon} /></span>
                <span>{s.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* آخرین اخبار */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            title="آخرین اخبار"
            text="رویدادها، پروژه‌ها و گزارش‌های شهری مهریز"
            link={{ to: '/news', label: 'مشاهده همه اخبار' }}
          />
          <Tabs tabs={newsTabs} active={newsTab} onChange={setNewsTab} />
          <div className="grid grid-3 fade-up" key={newsTab}>
            {filteredNews.map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>

      {/* آگهی‌ها */}
      <section className="section">
        <div className="container">
          <SectionHeading
            title="آگهی‌های شهرداری"
            text="مناقصه، مزایده و فراخوان‌های رسمی شهرداری مهریز"
            link={{ to: '/announcements', label: 'مشاهده همه آگهی‌ها' }}
          />
          <AnnouncementTable items={latestAnnouncements} />
          <div className="mt-3">
            <Callout icon="megaphone" title="سامانه ۱۳۷ — صدای شما در شهرداری">
              مشکلات محیط شهری، پیشنهادها و انتقادهای خود را در کمتر از یک دقیقه ثبت کنید و از طریق کد رهگیری پیگیری نمایید.
              <div className="mt-2">
                <Link to="/citizen-login?next=%2Fcitizen%2Frequests%2Fnew" className="btn btn-accent btn-sm">ثبت درخواست <Icon name="arrowLeft" /></Link>
              </div>
            </Callout>
          </div>
        </div>
      </section>

      {/* لینک‌های مفید */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            title="لینک‌های مفید"
            text="دسترسی به درگاه‌ها و سامانه‌های مرتبط با شهرداری"
          />
          <div className="links-grid">
            {usefulLinks.map((l) => (
              l.url.startsWith('/') ? (
                <Link key={l.label} to={l.url} className="useful-link">
                  <Icon name="link" size={18} /> {l.label}
                </Link>
              ) : (
                <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="useful-link">
                  <Icon name="link" size={18} /> {l.label}
                </a>
              )
            ))}
          </div>
        </div>
      </section>

      {/* شفافیت */}
      <section className="section">
        <div className="container">
          <SectionHeading
            title="گزارش‌های شفاف از عملکرد شهری"
            text="بودجه، هزینه‌کرد و شاخص‌های عملکرد شهرداری به صورت عمومی منتشر می‌شود."
            link={{ to: '/transparency', label: 'مشاهده سامانه شفافیت' }}
          />
          <div className="grid grid-4">
            {transparency.performance.map((p, i) => (
              <div className="stat" key={i}>
                <div className="num">{p.value}</div>
                <div className="lbl">{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* شورای شهر */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            title="تصمیم‌هایی که شهر را می‌سازند"
            text="مصوبات، تقویم جلسات و بانک قوانین شورای اسلامی شهر مهریز در دسترس عموم است."
            link={{ to: '/council', label: 'ورود به بخش شورا' }}
          />
          <div className="grid grid-2" style={{ gap: 20, alignItems: 'start' }}>
            <div className="card" style={{ padding: 8 }}>
              {council.decisions.slice(0, 3).map((d) => (
                <Link key={d.code} to={`/council/decisions/${d.id}`} className="info-card" style={{ borderRadius: 6, margin: 8, background: '#fff', border: '1px solid var(--line)' }}>
                  <span className="ic"><Icon name="gavel" /></span>
                  <div>
                    <strong>{d.title}</strong>
                    <span>{d.code} · {d.date} · {d.cat}</span>
                  </div>
                  <span style={{ marginInlineStart: 'auto', color: 'var(--primary-600)', display: 'grid', placeItems: 'center' }}>
                    <Icon name="arrowLeft" size={18} />
                  </span>
                </Link>
              ))}
            </div>
            <div className="card" style={{ padding: 22 }}>
              <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.1rem' }}>
                <Icon name="calendar" /> تقویم جلسات آینده
              </h3>
              <div className="timeline">
                {council.calendar.map((c, i) => (
                  <div className="timeline-item" key={i}>
                    <div className="t-date">{c.date} — ساعت {c.time}</div>
                    <div className="t-title">{c.title}</div>
                    <span className="text-muted" style={{ fontSize: '.92rem', fontWeight: 600 }}>{c.place}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* گالری */}
      <section className="section">
        <div className="container">
          <SectionHeading
            title="مهریز در یک نگاه"
            text="تصاویری از فضاهای شهری، رویدادها و میراث مهریز."
            link={{ to: '/news', label: 'مشاهده گالری کامل' }}
          />
          <GalleryGrid items={gallery.slice(0, 6)} featuredFirst />
        </div>
      </section>

      {/* فراخوان نهایی */}
      <section className="section section--white">
        <div className="container">
          <div className="card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 24, padding: '30px 34px', flexWrap: 'wrap', background: 'var(--primary-700)', border: 'none' }}>
            <div style={{ color: '#fff' }}>
              <h2 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 800 }}>نیاز به پیگیری درخواست دارید؟</h2>
              <p style={{ color: '#d6f3ee', marginTop: 4, fontWeight: 600 }}>با سامانه ۱۳۷ شهرداری مهریز در ارتباط باشید؛ پاسخ‌گویی شبانه‌روزی.</p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/citizen-login?next=%2Fcitizen%2Frequests%2Fnew" className="btn btn-accent">ثبت درخواست <Icon name="arrowLeft" /></Link>
              <Link to="/about" className="btn btn-light">تماس با ما <Icon name="phone" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
