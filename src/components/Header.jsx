import { useState, useEffect } from 'react'
import { publicAsset } from '../utils/assets.js'
import { NavLink, Link, useLocation } from 'react-router-dom'
import Icon from './Icons.jsx'
import { site } from '../data/demoData.js'
import { citizenLoginUrl, getCitizenSession } from '../pages/citizen/citizenSession.js'

const navItems = [
  { to: '/', label: 'خانه', exact: true },
  { to: '/news', label: 'اخبار و اطلاع‌رسانی' },
  { to: '/about', label: 'معرفی و ساختار' },
  { to: '/council', label: 'شورای شهر' },
  { to: '/announcements', label: 'آگهی‌ها' },
  { to: '/transparency', label: 'شفافیت' },
]

// منوی موبایل همه صفحات (دسکتاپ برای یک‌خط ماندن منو، سامانه‌های فاز ۲ در دکمه ۱۳۷ و منوی موبایل)
const mobileNavItems = [
  ...navItems,
  { to: '/city-map', label: 'نقشه جامع شهر' },
  { to: '/day-night-market', label: 'روز و شب بازار' },
  { to: '/search', label: 'جست‌وجوی سایت' },
]

function useFontSize() {
  const [size, setSize] = useState(16)
  useEffect(() => { document.documentElement.style.fontSize = size + 'px' }, [size])
  const dec = () => setSize((s) => Math.max(13, s - 1))
  const inc = () => setSize((s) => Math.min(22, s + 1))
  const reset = () => setSize(16)
  return { dec, inc, reset }
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const fs = useFontSize()
  const location = useLocation()

  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <>
      {/* نوار بالا */}
      <div className="topbar">
        <div className="container">
          <div className="topbar-contact">
            <span><Icon name="phone" /> {site.phone}</span>
            <span><Icon name="pin" /> {site.address}</span>
          </div>
          <div className="topbar-links">
            <Link to="/search"><Icon name="search" /> جست‌وجو</Link>
            <span style={{ opacity: .85 }}>نسخه دسترس‌پذیر</span>
            <div className="topbar-tools" role="group" aria-label="تغییر اندازه متن">
              <button className="fs-btn" onClick={fs.dec} aria-label="کوچک‌تر">A−</button>
              <button className="fs-btn" onClick={fs.reset} aria-label="اندازه پیش‌فرض">A</button>
              <button className="fs-btn" onClick={fs.inc} aria-label="بزرگ‌تر">A+</button>
            </div>
            <a href={site.social.telegram} target="_blank" rel="noreferrer" aria-label="تلگرام"><Icon name="telegram" /></a>
            <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="اینستاگرام"><Icon name="instagram" /></a>
          </div>
        </div>
      </div>

      {/* هدر اصلی */}
      <header className="header">
        <div className="container">
          <Link to="/" className="brand" aria-label="صفحه اصلی شهرداری مهریز">
            <img src={publicAsset('logo.svg')} alt="" />
            <span className="brand-text">
              <strong>{site.name}</strong>
              <small>پورتال خدمات شهری</small>
            </span>
          </Link>

          <nav className="nav" aria-label="ناوبری اصلی">
            {navItems.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.exact}
                className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link to={getCitizenSession() ? '/citizen' : citizenLoginUrl('/citizen')} className="btn btn-primary btn-sm">
              <Icon name="user" size={18} /> {getCitizenSession() ? 'پنل شهروندی' : 'ورود شهروندان'}
            </Link>
            <button className="menu-toggle" aria-label="باز کردن منو" aria-expanded={open} onClick={() => setOpen(true)}>
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      {/* منوی موبایل */}
      <div className={'mobile-backdrop' + (open ? ' open' : '')} onClick={() => setOpen(false)} />
      <aside className={'mobile-menu' + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="mobile-menu-head">
          <span className="brand-text"><strong>{site.name}</strong></span>
          <button className="menu-toggle" aria-label="بستن منو" onClick={() => setOpen(false)} style={{ display: 'grid' }}>
            <Icon name="close" />
          </button>
        </div>
        <nav className="mobile-nav" aria-label="ناوبری موبایل">
          {mobileNavItems.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.exact} className={({ isActive }) => (isActive ? 'active' : '')}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <Link to={getCitizenSession() ? '/citizen' : citizenLoginUrl('/citizen')} className="btn btn-primary mobile-login-btn">
            <Icon name="user" /> {getCitizenSession() ? 'ورود به پنل شهروندی' : 'ورود شهروندان'}
          </Link>
          <p><Icon name="phone" /> {site.phone}</p>
          <p><Icon name="pin" /> {site.address}</p>
        </div>
      </aside>
    </>
  )
}
