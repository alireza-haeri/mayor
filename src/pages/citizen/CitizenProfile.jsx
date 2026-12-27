import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'
import { faNum } from '../../components/ui.jsx'
import { vehicles, properties } from '../../data/demoData.js'
import {
  clearCitizenSession,
  formatPhone,
  getCitizenProfile,
  saveCitizenProfile,
} from './citizenSession.js'

export default function CitizenProfile() {
  const navigate = useNavigate()
  const initialProfile = useMemo(() => getCitizenProfile(), [])
  const [profile, setProfile] = useState(initialProfile)
  const [saved, setSaved] = useState(false)

  const completion = useMemo(() => {
    const fields = [profile.name, profile.phone, profile.email, profile.address, profile.code]
    const filled = fields.filter((value) => String(value || '').trim()).length
    return Math.round((filled / fields.length) * 100)
  }, [profile])

  const update = (field) => (e) => {
    setProfile((current) => ({ ...current, [field]: e.target.value }))
    setSaved(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const nextProfile = {
      ...profile,
      name: profile.name.trim(),
      phone: formatPhone(profile.phone),
      email: profile.email.trim(),
      address: profile.address.trim(),
    }
    saveCitizenProfile(nextProfile)
    setProfile(nextProfile)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 3200)
  }

  const logout = () => {
    clearCitizenSession()
    navigate('/citizen-login', { replace: true })
  }

  return (
    <div className="citizen-page fade-up">
      <section className="citizen-page-head">
        <div>
          <span className="badge"><Icon name="user" size={15} /> حساب شهروند</span>
          <h1>پروفایل و تنظیمات</h1>
          <p>اطلاعات تماس و نشانی شما برای پیگیری درخواست‌ها و نمایش قبض‌ها استفاده می‌شود.</p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
          <Icon name="logout" /> خروج از پنل
        </button>
      </section>

      <section className="citizen-profile-layout">
        <form className="form-card citizen-profile-form" onSubmit={submit}>
          <div className="citizen-profile-form-head">
            <span className="citizen-avatar citizen-avatar--lg"><Icon name="user" size={28} /></span>
            <div>
              <h2>اطلاعات حساب شهروند</h2>
              <p>کد شهروندی: {profile.code} · عضویت از سال {profile.memberSince}</p>
            </div>
            <strong>{faNum(completion)}٪</strong>
          </div>

          <div className="citizen-progress" role="progressbar" aria-valuenow={completion} aria-valuemin="0" aria-valuemax="100" aria-label={`تکمیل پروفایل، ${faNum(completion)} درصد`}>
            <span style={{ width: `${completion}%` }} />
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="citizen-profile-name">نام و نام خانوادگی</label>
              <input id="citizen-profile-name" type="text" value={profile.name} onChange={update('name')} autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="citizen-profile-phone">شماره موبایل</label>
              <input id="citizen-profile-phone" type="tel" value={profile.phone} onChange={update('phone')} autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor="citizen-profile-email">ایمیل</label>
              <input id="citizen-profile-email" type="email" value={profile.email || ''} onChange={update('email')} autoComplete="email" placeholder="example@mail.ir" />
            </div>
            <div className="field">
              <label htmlFor="citizen-profile-address">نشانی</label>
              <input id="citizen-profile-address" type="text" value={profile.address || ''} onChange={update('address')} autoComplete="street-address" placeholder="خیابان، کوچه، پلاک" />
            </div>
          </div>

          <div className="citizen-profile-actions">
            <button type="submit" className="btn btn-primary"><Icon name="check" /> ذخیره تغییرات</button>
            {saved && <span className="citizen-saved-note"><Icon name="check" size={17} /> اطلاعات در همین مرورگر به‌روزرسانی شد.</span>}
          </div>
          <p className="text-muted demo-note">نسخه ارائه است؛ ذخیره‌سازی سمت سرور و اطلاع‌رسانی واقعی پس از اتصال پنل به سامانه شهرداری فعال می‌شود.</p>
        </form>

        <aside className="citizen-side-stack">
          <section className="citizen-panel-card">
            <div className="citizen-card-head">
              <div>
                <h2>خودروهای من</h2>
                <p>برای مشاهده و پرداخت عوارض خودرو</p>
              </div>
              <Link to="/citizen/bills/car" className="link-more">مشاهده <Icon name="arrowLeft" size={16} /></Link>
            </div>
            <div className="citizen-asset-list">
              {vehicles.map((vehicle) => (
                <Link key={vehicle.id} to="/citizen/bills/car" className="citizen-asset">
                  <Icon name="car" />
                  <span><strong>{vehicle.plate}</strong><small>{vehicle.type} · مدل {vehicle.model}</small></span>
                </Link>
              ))}
            </div>
          </section>

          <section className="citizen-panel-card">
            <div className="citizen-card-head">
              <div>
                <h2>املاک من</h2>
                <p>برای مشاهده قبض نوسازی و خدمات شهری</p>
              </div>
              <Link to="/citizen/bills/property" className="link-more">مشاهده <Icon name="arrowLeft" size={16} /></Link>
            </div>
            <div className="citizen-asset-list">
              {properties.map((property) => (
                <Link key={property.id} to="/citizen/bills/property" className="citizen-asset">
                  <Icon name="building" />
                  <span><strong>کد نوسازی {property.renewalCode}</strong><small>{property.address} · {property.area} مترمربع</small></span>
                </Link>
              ))}
            </div>
          </section>

          <section className="citizen-panel-card citizen-security-card">
            <Icon name="shield" size={26} />
            <div>
              <h2>امنیت حساب</h2>
              <p>ورود شهروند با کد تأیید پیامکی انجام می‌شود و پنل مدیریت شهرداری مسیر ورود کاملاً جداگانه دارد.</p>
            </div>
          </section>
        </aside>
      </section>
    </div>
  )
}
