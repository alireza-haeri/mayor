import { useEffect, useState } from 'react'
import { publicAsset } from '../../utils/assets.js'
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'
import { faNum } from '../../components/ui.jsx'
import { site } from '../../data/demoData.js'
import { citizenSummary } from './citizenData.js'
import {
  clearCitizenSession,
  getCitizenProfile,
  getCitizenSession,
} from './citizenSession.js'

const navItems = [
  { to: '/citizen', label: 'داشبورد', icon: 'dashboard', end: true },
  { to: '/citizen/requests', label: 'درخواست‌های ۱۳۷', icon: 'bell', badge: citizenSummary.activeRequests },
  { to: '/citizen/bills', label: 'قبض‌ها و پرداخت‌ها', icon: 'wallet', badge: citizenSummary.unpaidBills },
  { to: '/citizen/permits', label: 'شهرسازی و پروانه', icon: 'building' },
  { to: '/citizen/banners', label: 'رزرو بنر و تابلو', icon: 'image' },
  { to: '/citizen/street-naming', label: 'نام‌گذاری معابر', icon: 'pin' },
  { to: '/citizen/services', label: 'همه خدمات', icon: 'layers' },
  { to: '/citizen/notifications', label: 'فعالیت‌ها و اعلان‌ها', icon: 'ticket' },
  { to: '/citizen/profile', label: 'پروفایل و تنظیمات', icon: 'sliders' },
]

const bottomNavItems = [
  { to: '/citizen', label: 'داشبورد', icon: 'dashboard', end: true },
  { to: '/citizen/requests', label: 'درخواست‌ها', icon: 'bell' },
  { to: '/citizen/bills', label: 'قبض‌ها', icon: 'wallet' },
  { to: '/citizen/services', label: 'خدمات', icon: 'layers' },
  { to: '/citizen/profile', label: 'پروفایل', icon: 'user' },
]

function pageTitle(pathname) {
  if (pathname.startsWith('/citizen/requests/new')) return 'ثبت درخواست جدید'
  if (pathname.startsWith('/citizen/requests')) return 'درخواست‌های ۱۳۷ من'
  if (pathname.startsWith('/citizen/bills/car')) return 'عوارض خودرو'
  if (pathname.startsWith('/citizen/bills/property')) return 'عوارض ملک و نوسازی'
  if (pathname.startsWith('/citizen/bills')) return 'قبض‌ها و پرداخت‌ها'
  if (pathname.startsWith('/citizen/permits')) return 'شهرسازی و پروانه'
  if (pathname.startsWith('/citizen/banners')) return 'رزرو بنر و تابلو'
  if (pathname.startsWith('/citizen/street-naming')) return 'نام‌گذاری معابر'
  if (pathname.startsWith('/citizen/services')) return 'همه خدمات شهروندی'
  if (pathname.startsWith('/citizen/notifications')) return 'فعالیت‌ها و اعلان‌ها'
  if (pathname.startsWith('/citizen/profile')) return 'پروفایل و تنظیمات'
  return 'داشبورد شهروندی'
}

export default function CitizenLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [session, setSession] = useState(() => getCitizenSession())
  const [profile, setProfile] = useState(() => getCitizenProfile())

  useEffect(() => {
    const refresh = () => {
      const nextSession = getCitizenSession()
      setSession(nextSession)
      setProfile(getCitizenProfile(nextSession))
    }
    window.addEventListener('mehriz-citizen-session-changed', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('mehriz-citizen-session-changed', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  if (!session) {
    const next = `${location.pathname}${location.search}`
    return <Navigate to={`/citizen-login?next=${encodeURIComponent(next)}`} replace />
  }

  const logout = () => {
    clearCitizenSession()
    navigate('/citizen-login', { replace: true })
  }

  const notificationCount = citizenSummary.overdueBills + citizenSummary.activeRequests + citizenSummary.activePermits

  const sidebarContent = (
    <>
      <Link to="/" className="citizen-sidebar-brand" aria-label="بازگشت به سایت اصلی شهرداری">
        <img src={publicAsset('logo.svg')} alt="" />
        <span>
          <strong>{site.name}</strong>
          <small>پنل شهروندان</small>
        </span>
      </Link>

      <div className="citizen-sidebar-profile">
        <span className="citizen-avatar"><Icon name="user" size={24} /></span>
        <div>
          <strong>{profile.name}</strong>
          <small>{profile.code}</small>
          <small>{profile.phone}</small>
        </div>
      </div>

      <nav className="citizen-nav" aria-label="ناوبری پنل شهروندی">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => 'citizen-nav-link' + (isActive ? ' active' : '')}
          >
            <Icon name={item.icon} size={20} />
            <span>{item.label}</span>
            {item.badge > 0 && <b>{faNum(item.badge)}</b>}
          </NavLink>
        ))}
      </nav>

      <div className="citizen-sidebar-foot">
        <Link to="/" className="citizen-nav-link">
          <Icon name="globe" size={20} />
          <span>بازگشت به سایت عمومی</span>
        </Link>
        <button type="button" className="citizen-nav-link citizen-logout" onClick={logout}>
          <Icon name="logout" size={20} />
          <span>خروج از پنل</span>
        </button>
        <p>نسخه نمایشی پنل شهروندی</p>
      </div>
    </>
  )

  return (
    <div className="citizen-shell">
      <a href="#citizen-main" className="skip-link">رفتن به محتوای پنل</a>

      <aside className="citizen-sidebar" aria-label="منوی کناری پنل شهروندی">
        {sidebarContent}
      </aside>

      <div
        className={'citizen-sidebar-backdrop' + (menuOpen ? ' open' : '')}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside className={'citizen-mobile-sidebar' + (menuOpen ? ' open' : '')} aria-hidden={!menuOpen}>
        <button type="button" className="citizen-icon-btn citizen-mobile-close" onClick={() => setMenuOpen(false)} aria-label="بستن منوی پنل">
          <Icon name="close" />
        </button>
        {sidebarContent}
      </aside>

      <div className="citizen-panel-main">
        <header className="citizen-topbar">
          <button type="button" className="citizen-icon-btn citizen-menu-btn" onClick={() => setMenuOpen(true)} aria-label="باز کردن منوی پنل" aria-expanded={menuOpen}>
            <Icon name="menu" />
          </button>

          <div className="citizen-topbar-title">
            <span>پنل شهروندان شهرداری مهریز</span>
            <strong>{pageTitle(location.pathname)}</strong>
          </div>

          <div className="citizen-topbar-actions">
            <Link to="/search" className="citizen-icon-btn" aria-label="جست‌وجو در سایت عمومی">
              <Icon name="search" size={20} />
            </Link>
            <Link to="/citizen/notifications" className="citizen-icon-btn citizen-bell" aria-label={`اعلان‌ها، ${faNum(notificationCount)} مورد`}>
              <Icon name="bell" size={21} />
              {notificationCount > 0 && <b>{faNum(notificationCount)}</b>}
            </Link>
            <Link to="/citizen/profile" className="citizen-top-profile">
              <span className="citizen-avatar citizen-avatar--sm"><Icon name="user" size={19} /></span>
              <span>
                <strong>{profile.name}</strong>
                <small>حساب شهروند</small>
              </span>
            </Link>
          </div>
        </header>

        <main id="citizen-main" className="citizen-content" tabIndex="-1">
          <Outlet />
        </main>
      </div>

      <nav className="citizen-bottom-nav" aria-label="ناوبری سریع پنل شهروندی">
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => 'citizen-bottom-link' + (isActive ? ' active' : '')}
          >
            <Icon name={item.icon} size={21} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
