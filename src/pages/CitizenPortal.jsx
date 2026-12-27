import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, StatusBadge, Callout, faNum, faPrice } from '../components/ui.jsx'
import {
  citizenProfile,
  requests137,
  reservations,
  transparency,
  vehicles,
  properties,
  permitRequests,
} from '../data/demoData.js'

const quickServices = [
  { icon: 'bell', title: 'سامانه ۱۳۷', text: 'ثبت و پیگیری درخواست شهروندی', to: '/citizen137' },
  { icon: 'car', title: 'عوارض خودرو', text: 'استعلام پلاک و پرداخت نمایشی قبض', to: '/car-tax' },
  { icon: 'receipt', title: 'عوارض ملک', text: 'قبض نوسازی، پسماند و خدمات شهری', to: '/property-tax' },
  { icon: 'building', title: 'شهرسازی و پروانه', text: 'پیگیری درخواست و استعلام ملک', to: '/urban-permits' },
  { icon: 'map', title: 'نقشه جامع شهر', text: 'معابر، مراکز شهری و تابلوها', to: '/city-map' },
  { icon: 'pin', title: 'نام‌گذاری معابر', text: 'جست‌وجوی معبر و ثبت پیشنهاد', to: '/street-naming' },
  { icon: 'image', title: 'رزرو بنر', text: 'تابلوهای تبلیغاتی و رزرو آنلاین', to: '/banners' },
  { icon: 'store', title: 'روز و شب بازار', text: 'غرفه‌ها و خدمات بازار شهر', to: '/day-night-market' },
]

export default function CitizenPortal() {
  const [profile, setProfile] = useState(citizenProfile)
  const [saved, setSaved] = useState(false)

  const unpaidBills = useMemo(() => {
    const carBills = vehicles.flatMap((v) => v.bills.map((b) => ({
      id: b.id,
      title: `${b.title} · ${v.plate}`,
      amount: b.principal + b.penalty + b.serviceFee,
      status: b.status,
      due: b.due,
      to: '/car-tax',
      action: 'پرداخت خودرو',
    })))
    const propertyBills = properties.flatMap((p) => p.bills.map((b) => ({
      id: b.id,
      title: `${b.title} · ${p.renewalCode}`,
      amount: b.principal + b.penalty + b.serviceFee,
      status: b.status,
      due: b.due,
      to: '/property-tax',
      action: 'پرداخت ملک',
    })))
    return [...carBills, ...propertyBills].filter((b) => b.status !== 'پرداخت شده')
  }, [])

  const unpaidTotal = unpaidBills.reduce((sum, b) => sum + b.amount, 0)
  const active137 = requests137.filter((r) => r.status !== 'پاسخ داده شد').length

  const activities = [
    ...requests137.map((r) => ({ type: 'سامانه ۱۳۷', title: r.subject, meta: `${r.code} · ${r.date}`, status: r.status, to: `/citizen137/${encodeURIComponent(r.code)}` })),
    ...reservations.map((r) => ({ type: 'رزرو بنر', title: `${r.type} · ${r.location}`, meta: `${r.code} · ${r.period}`, status: r.status, to: '/banners' })),
    ...permitRequests.map((r) => ({ type: 'شهرسازی', title: `${r.type} · ${r.address}`, meta: `${r.code} · ${r.date}`, status: r.status, to: '/urban-permits' })),
    ...transparency.requests.map((r) => ({ type: 'شفافیت', title: r.title, meta: `${r.id} · ${r.date}`, status: r.status, to: '/transparency' })),
  ]

  const saveProfile = (e) => {
    e.preventDefault()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 3000)
  }

  return (
    <>
      <PageHero
        title="درگاه یکپارچه شهروندی"
        text="پروفایل نمونه، قبض‌های در انتظار پرداخت و خلاصه فعالیت‌های شما در سامانه‌های شهرداری مهریز؛ بدون ورود واقعی و فقط با داده نمایشی."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'خدمات الکترونیک' }, { label: 'درگاه شهروندی' }]}
      />

      <section className="section">
        <div className="container">
          <div className="portal-hero">
            <div className="portal-profile-card">
              <span className="portal-avatar"><Icon name="user" size={34} /></span>
              <div>
                <span className="badge">حساب نمایشی شهروند</span>
                <h2>{profile.name}</h2>
                <p>{profile.code} · عضویت از سال {profile.memberSince}</p>
                <p className="text-muted">{profile.phone} · {profile.email}</p>
              </div>
            </div>
            <div className="portal-stats">
              <div className="stat"><div className="num">{faNum(active137)}</div><div className="lbl">درخواست ۱۳۷ در حال رسیدگی</div></div>
              <div className="stat"><div className="num">{faNum(unpaidBills.length)}</div><div className="lbl">قبض در انتظار پرداخت</div><div className="portal-stat-note">{faPrice(unpaidTotal)} تومان</div></div>
              <div className="stat"><div className="num">{faNum(reservations.length)}</div><div className="lbl">رزرو بنر و تابلو</div></div>
              <div className="stat"><div className="num">{faNum(permitRequests.length)}</div><div className="lbl">پرونده شهرسازی</div></div>
            </div>
          </div>

          <div className="section-head mt-4">
            <h2>خدمات سریع شهروندی</h2>
            <p>همه سامانه‌های اصلی شهرداری از همین درگاه در دسترس‌اند.</p>
          </div>
          <div className="quick-services-grid">
            {quickServices.map((s) => (
              <Link key={s.title} to={s.to} className="quick-service-card">
                <span className="circle"><Icon name={s.icon} /></span>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </Link>
            ))}
          </div>

          <div className="portal-grid mt-4">
            <div className="detail-panel">
              <h2>فعالیت‌های اخیر</h2>
              <div className="related-text-list">
                {activities.map((a) => (
                  <Link key={`${a.type}-${a.title}`} to={a.to} className="related-text-item">
                    <span className="badge">{a.type}</span>
                    <strong>{a.title}</strong>
                    <span>{a.meta}</span>
                    <StatusBadge status={a.status} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="detail-panel">
              <h2>قبض‌های سررسید و در انتظار پرداخت</h2>
              <div className="related-text-list">
                {unpaidBills.map((b) => (
                  <Link key={b.id} to={b.to} className="related-text-item">
                    <strong>{b.title}</strong>
                    <span>سررسید {b.due} · {faPrice(b.amount)} تومان</span>
                    <span><StatusBadge status={b.status} /> <span className="link-more">{b.action} <Icon name="arrowLeft" size={16} /></span></span>
                  </Link>
                ))}
              </div>
              {unpaidBills.length === 0 && <p className="text-muted">قبض پرداخت‌نشده‌ای در داده نمایشی وجود ندارد.</p>}
            </div>
          </div>

          <div className="portal-grid mt-4" style={{ alignItems: 'start' }}>
            <form className="form-card" onSubmit={saveProfile}>
              <h2 style={{ fontSize: '1.15rem', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="user" /> اطلاعات حساب نمایشی
              </h2>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="portal-name">نام و نام خانوادگی</label>
                  <input id="portal-name" type="text" value={profile.name} onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="field">
                  <label htmlFor="portal-phone">شماره تماس</label>
                  <input id="portal-phone" type="tel" value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} />
                </div>
                <div className="field">
                  <label htmlFor="portal-email">ایمیل</label>
                  <input id="portal-email" type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="field">
                  <label htmlFor="portal-address">نشانی</label>
                  <input id="portal-address" type="text" value={profile.address} onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary"><Icon name="check" /> ذخیره نمایشی اطلاعات</button>
              {saved && <p className="mt-2" style={{ color: '#047857', fontWeight: 800 }}>اطلاعات فقط در همین صفحه و به‌صورت نمایشی به‌روزرسانی شد.</p>}
              <p className="text-muted mt-2 demo-note">در این فاز هیچ حساب کاربری واقعی، ورود یا ذخیره‌سازی سمت سرور وجود ندارد.</p>
            </form>

            <div>
              <Callout icon="shield" title="درگاه یکپارچه، بدون بک‌اند">
                این داشبورد الگوی فرانت‌اند درگاه شهروندی است و داده‌های سامانه‌های قبلی را در یک صفحه تجمیع می‌کند. ورود واقعی، احراز هویت و همگام‌سازی قبض‌ها در مرحله اتصال سامانه انجام خواهد شد.
              </Callout>
              <div className="detail-panel mt-3">
                <h2>میانبرهای مهم</h2>
                <div className="related-text-list">
                  <Link to="/citizen137" className="related-text-item"><strong>ثبت درخواست جدید در ۱۳۷</strong><span>گزارش مشکل، پیشنهاد یا انتقاد</span></Link>
                  <Link to="/announcements" className="related-text-item"><strong>آگهی‌ها و مناقصه‌ها</strong><span>فرصت‌های قراردادی با شهرداری</span></Link>
                  <Link to="/transparency" className="related-text-item"><strong>درخواست اطلاعات</strong><span>دسترسی آزاد به اطلاعات عمومی</span></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
