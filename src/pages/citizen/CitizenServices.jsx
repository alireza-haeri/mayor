import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'

const services = [
  { icon: 'bell', title: 'سامانه ۱۳۷', text: 'ثبت گزارش، پیشنهاد و انتقاد شهروندی', to: '/citizen/requests/new', area: 'panel' },
  { icon: 'ticket', title: 'پیگیری درخواست‌ها', text: 'مشاهده مرحله رسیدگی درخواست‌های ثبت‌شده', to: '/citizen/requests', area: 'panel' },
  { icon: 'car', title: 'عوارض خودرو', text: 'استعلام پلاک، مشاهده قبض و پرداخت نمایشی', to: '/citizen/bills/car', area: 'panel' },
  { icon: 'receipt', title: 'عوارض ملک و نوسازی', text: 'قبض نوسازی، پسماند و خدمات شهری', to: '/citizen/bills/property', area: 'panel' },
  { icon: 'building', title: 'شهرسازی و پروانه', text: 'ثبت درخواست، پیگیری پرونده و استعلام ملک', to: '/citizen/permits', area: 'panel' },
  { icon: 'image', title: 'رزرو بنر و تابلو', text: 'انتخاب تابلو، محاسبه هزینه و ثبت رزرو', to: '/citizen/banners', area: 'panel' },
  { icon: 'pin', title: 'نام‌گذاری معابر', text: 'مشاهده معابر و ثبت پیشنهاد نام جدید', to: '/citizen/street-naming', area: 'panel' },
  { icon: 'map', title: 'نقشه جامع شهر', text: 'مراکز شهری، معابر و تابلوها روی نقشه', to: '/city-map', area: 'public' },
  { icon: 'store', title: 'روز و شب بازار', text: 'غرفه‌ها، محصولات و موقعیت بازار شهر', to: '/day-night-market', area: 'public' },
  { icon: 'news', title: 'اخبار شهرداری', text: 'آخرین خبرها و اطلاع‌رسانی‌های رسمی', to: '/news', area: 'public' },
  { icon: 'megaphone', title: 'آگهی‌ها و مناقصه‌ها', text: 'فرصت‌های قراردادی با شهرداری مهریز', to: '/announcements', area: 'public' },
  { icon: 'eye', title: 'سامانه شفافیت', text: 'بودجه، عملکرد و درخواست اطلاعات عمومی', to: '/transparency', area: 'public' },
]

export default function CitizenServices() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => services.filter((service) => {
    const q = query.trim()
    return !q || `${service.title} ${service.text}`.includes(q)
  }), [query])

  return (
    <div className="citizen-page fade-up">
      <section className="citizen-page-head">
        <div>
          <span className="badge"><Icon name="layers" size={15} /> دسترسی یکجا به خدمات</span>
          <h1>همه خدمات شهروندی</h1>
          <p>خدمات اختصاصی داخل پنل انجام می‌شود؛ خدمات عمومی برای مشاهده اطلاعات، شما را به سایت اصلی می‌برد.</p>
        </div>
      </section>

      <div className="citizen-toolbar">
        <div className="search-box citizen-search-box">
          <Icon name="search" size={19} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجوی خدمت..." aria-label="جست‌وجوی خدمات شهروندی" />
        </div>
        <div className="citizen-service-legend" aria-label="راهنمای نوع خدمت">
          <span><i className="dot dot--panel" /> داخل پنل</span>
          <span><i className="dot dot--public" /> سایت عمومی</span>
        </div>
      </div>

      {filtered.length ? (
        <section className="citizen-services-grid" aria-label="فهرست خدمات">
          {filtered.map((service) => (
            <Link key={service.title} to={service.to} className="citizen-service-card">
              <span className="citizen-service-icon"><Icon name={service.icon} /></span>
              <span className="citizen-service-main">
                <strong>{service.title}</strong>
                <small>{service.text}</small>
              </span>
              <span className={'citizen-service-kind is-' + service.area}>
                {service.area === 'panel' ? 'داخل پنل' : 'سایت عمومی'}
              </span>
              <Icon name="arrowLeft" size={18} className="citizen-service-arrow" />
            </Link>
          ))}
        </section>
      ) : (
        <section className="citizen-empty">
          <span><Icon name="search" size={30} /></span>
          <h2>خدمتی پیدا نشد</h2>
          <p>عبارت دیگری را جست‌وجو کنید.</p>
        </section>
      )}
    </div>
  )
}
