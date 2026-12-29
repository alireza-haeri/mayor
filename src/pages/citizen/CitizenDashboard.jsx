import { Link } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'
import { StatusBadge, faNum, faPrice } from '../../components/ui.jsx'
import { news, vehicles, properties } from '../../data/demoData.js'
import {
  buildCitizenActivities,
  citizenSummary,
  getMyRequests137,
  overdueCitizenBills,
  unpaidCitizenBills,
} from './citizenData.js'
import { getCitizenProfile } from './citizenSession.js'

const quickActions = [
  { icon: 'bell', title: 'ثبت درخواست ۱۳۷', text: 'گزارش مشکل یا ثبت پیشنهاد شهری', to: '/citizen/requests/new' },
  { icon: 'car', title: 'عوارض خودرو', text: 'استعلام پلاک و پرداخت قبض', to: '/citizen/bills/car' },
  { icon: 'receipt', title: 'عوارض ملک', text: 'قبض نوسازی و خدمات شهری', to: '/citizen/bills/property' },
  { icon: 'building', title: 'شهرسازی و پروانه', text: 'ثبت و پیگیری پرونده ملک', to: '/citizen/permits' },
  { icon: 'image', title: 'رزرو بنر', text: 'انتخاب تابلو و بازه زمانی', to: '/citizen/banners' },
  { icon: 'pin', title: 'نام‌گذاری معابر', text: 'مشاهده معابر و ثبت پیشنهاد', to: '/citizen/street-naming' },
]

function profileCompletion(profile) {
  const fields = [profile.name, profile.phone, profile.email, profile.address, profile.code]
  const filled = fields.filter((value) => String(value || '').trim()).length
  return Math.round((filled / fields.length) * 100)
}

export default function CitizenDashboard() {
  const profile = getCitizenProfile()
  const completion = profileCompletion(profile)
  const myRequests = getMyRequests137()
  const activities = buildCitizenActivities().slice(0, 6)

  const tasks = [
    ...overdueCitizenBills.map((bill) => ({
      id: `task-${bill.id}`,
      icon: bill.kind === 'car' ? 'car' : 'receipt',
      title: `پرداخت ${bill.kindLabel}`,
      text: `${bill.title} · ${bill.reference}`,
      meta: `سررسید ${bill.due} · ${faPrice(bill.amount)} تومان`,
      status: bill.status,
      to: bill.to,
      tone: 'danger',
    })),
    ...myRequests.filter((request) => request.status !== 'پاسخ داده شد').slice(0, 2).map((request) => ({
      id: `task-${request.code}`,
      icon: 'bell',
      title: 'پیگیری درخواست ۱۳۷',
      text: request.subject,
      meta: `${request.code} · ${request.date}`,
      status: request.status,
      to: `/citizen/requests/${encodeURIComponent(request.code)}`,
      tone: 'progress',
    })),
    ...unpaidCitizenBills.filter((bill) => bill.status !== 'سررسید شده').slice(0, 1).map((bill) => ({
      id: `task-${bill.id}`,
      icon: 'wallet',
      title: `قبض ${bill.kindLabel}`,
      text: `${bill.title} · ${bill.reference}`,
      meta: `سررسید ${bill.due} · ${faPrice(bill.amount)} تومان`,
      status: bill.status,
      to: bill.to,
      tone: 'pending',
    })),
  ].slice(0, 5)

  const statCards = [
    { icon: 'wallet', num: faNum(citizenSummary.unpaidBills), label: 'قبض پرداخت‌نشده', note: `${faPrice(citizenSummary.unpaidTotal)} تومان`, to: '/citizen/bills' },
    { icon: 'bell', num: faNum(citizenSummary.activeRequests), label: 'درخواست ۱۳۷ در حال رسیدگی', note: 'مشاهده وضعیت‌ها', to: '/citizen/requests' },
    { icon: 'building', num: faNum(citizenSummary.activePermits), label: 'پرونده شهرسازی فعال', note: `${faNum(citizenSummary.permits)} پرونده در حساب`, to: '/citizen/permits' },
    { icon: 'image', num: faNum(citizenSummary.reservations), label: 'رزرو بنر و تابلو', note: 'پیگیری رزروها', to: '/citizen/banners#my-reservations' },
  ]

  return (
    <div className="citizen-page fade-up">
      <section className="citizen-welcome">
        <div className="citizen-welcome-copy">
          <span className="badge badge--light"><Icon name="user" size={16} /> حساب شهروند {profile.code}</span>
          <h1>سلام، {profile.name}</h1>
          <p>وضعیت درخواست‌ها، قبض‌ها و پرونده‌های شما در شهرداری مهریز از همین پنل قابل پیگیری است.</p>
          <div className="citizen-welcome-actions">
            <Link to="/citizen/requests/new" className="btn btn-accent btn-sm"><Icon name="plus" /> ثبت درخواست جدید</Link>
            <Link to="/citizen/bills" className="btn btn-light btn-sm"><Icon name="wallet" /> مشاهده قبض‌ها</Link>
          </div>
        </div>
        <div className="citizen-welcome-profile">
          <span className="portal-avatar"><Icon name="user" size={34} /></span>
          <div>
            <strong>{profile.name}</strong>
            <span>{profile.phone}</span>
            <span>{profile.address || 'نشانی در پروفایل ثبت نشده است'}</span>
          </div>
          <Link to="/citizen/profile">ویرایش پروفایل <Icon name="arrowLeft" size={16} /></Link>
        </div>
      </section>

      <section className="citizen-stat-grid" aria-label="خلاصه وضعیت شهروند">
        {statCards.map((card) => (
          <Link key={card.label} to={card.to} className="citizen-stat-card">
            <span className="citizen-stat-icon"><Icon name={card.icon} /></span>
            <div>
              <strong>{card.num}</strong>
              <span>{card.label}</span>
              <small>{card.note}</small>
            </div>
            <Icon name="arrowLeft" size={18} className="citizen-stat-arrow" />
          </Link>
        ))}
      </section>

      <section className="citizen-dashboard-grid">
        <div className="citizen-panel-card">
          <div className="citizen-card-head">
            <div>
              <h2>کارهای نیازمند پیگیری</h2>
              <p>اولویت‌های فعلی حساب شما بر اساس سررسید و مرحله رسیدگی</p>
            </div>
            <Link to="/citizen/notifications" className="link-more">همه فعالیت‌ها <Icon name="arrowLeft" /></Link>
          </div>

          <div className="citizen-task-list">
            {tasks.map((task) => (
              <Link key={task.id} to={task.to} className={`citizen-task is-${task.tone}`}>
                <span className="citizen-task-icon"><Icon name={task.icon} /></span>
                <span className="citizen-task-main">
                  <strong>{task.title}</strong>
                  <span>{task.text}</span>
                  <small>{task.meta}</small>
                </span>
                <StatusBadge status={task.status} />
              </Link>
            ))}
            {tasks.length === 0 && <p className="text-muted">مورد فوری در حساب نمایشی شما وجود ندارد.</p>}
          </div>
        </div>

        <aside className="citizen-side-stack">
          <div className="citizen-panel-card">
            <div className="citizen-card-head">
              <div>
                <h2>تکمیل پروفایل</h2>
                <p>اطلاعات دقیق‌تر، پیگیری سریع‌تر</p>
              </div>
              <strong className="citizen-completion-num">{faNum(completion)}٪</strong>
            </div>
            <div className="citizen-progress" role="progressbar" aria-valuenow={completion} aria-valuemin="0" aria-valuemax="100" aria-label={`تکمیل پروفایل، ${faNum(completion)} درصد`}>
              <span style={{ width: `${completion}%` }} />
            </div>
            <p className="text-muted citizen-small-note">نشانی، ایمیل و شماره تماس شما برای نمایش قبض و اطلاع‌رسانی درخواست‌ها استفاده می‌شود.</p>
            <Link to="/citizen/profile" className="btn btn-ghost btn-sm">مدیریت اطلاعات حساب</Link>
          </div>

          <div className="citizen-panel-card">
            <div className="citizen-card-head">
              <div>
                <h2>دارایی‌های ثبت‌شده</h2>
                <p>خودروها و املاک مرتبط با حساب</p>
              </div>
            </div>
            <div className="citizen-asset-list">
              {vehicles.map((vehicle) => (
                <Link key={vehicle.id} to="/citizen/bills/car" className="citizen-asset">
                  <Icon name="car" />
                  <span><strong>{vehicle.plate}</strong><small>{vehicle.type} · مدل {vehicle.model}</small></span>
                </Link>
              ))}
              {properties.map((property) => (
                <Link key={property.id} to="/citizen/bills/property" className="citizen-asset">
                  <Icon name="building" />
                  <span><strong>کد نوسازی {property.renewalCode}</strong><small>{property.address}</small></span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="citizen-panel-card">
        <div className="citizen-card-head">
          <div>
            <h2>خدمات سریع</h2>
            <p>دسترسی مستقیم به پرکاربردترین خدمات داخل پنل</p>
          </div>
          <Link to="/citizen/services" className="link-more">مشاهده همه خدمات <Icon name="arrowLeft" /></Link>
        </div>
        <div className="citizen-quick-grid">
          {quickActions.map((action) => (
            <Link key={action.title} to={action.to} className="citizen-quick-card">
              <span className="citizen-quick-icon"><Icon name={action.icon} /></span>
              <strong>{action.title}</strong>
              <small>{action.text}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="citizen-dashboard-grid">
        <div className="citizen-panel-card">
          <div className="citizen-card-head">
            <div>
              <h2>آخرین فعالیت‌ها</h2>
              <p>ترکیبی از درخواست‌ها، قبض‌ها و پرونده‌های شما</p>
            </div>
          </div>
          <div className="citizen-activity-list">
            {activities.map((activity) => (
              <Link key={activity.id} to={activity.to} className="citizen-activity">
                <span className="citizen-activity-icon"><Icon name={activity.icon} /></span>
                <span className="citizen-activity-main">
                  <strong>{activity.title}</strong>
                  <small>{activity.type} · {activity.meta}</small>
                </span>
                <StatusBadge status={activity.status} />
              </Link>
            ))}
          </div>
        </div>

        <div className="citizen-panel-card">
          <div className="citizen-card-head">
            <div>
              <h2>تازه‌های سایت عمومی</h2>
              <p>خبرها و اطلاعیه‌های رسمی شهرداری</p>
            </div>
            <Link to="/news" className="link-more">همه اخبار <Icon name="arrowLeft" /></Link>
          </div>
          <div className="citizen-news-list">
            {news.slice(0, 3).map((item) => (
              <Link key={item.id} to={`/news/${item.id}`} className="citizen-news-item">
                <img src={item.img} alt="" loading="lazy" />
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.cat} · {item.date}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
