import { useEffect, useMemo, useState } from 'react'
import { publicAsset } from '../../utils/assets.js'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'
import { faNum } from '../../components/ui.jsx'
import { citizenProfile, site } from '../../data/demoData.js'
import {
  formatPhone,
  getCitizenSession,
  isValidMobile,
  normalizeDigits,
  sanitizeCitizenNext,
  saveCitizenProfile,
  saveCitizenSession,
} from './citizenSession.js'

const DEMO_OTP = '123456'

export function CitizenEntry({ next = '/citizen' }) {
  const target = sanitizeCitizenNext(next)
  if (getCitizenSession()) return <Navigate to={target} replace />
  return <Navigate to={`/citizen-login?next=${encodeURIComponent(target)}`} replace />
}

export function LegacyCitizenRequestEntry() {
  const { code = '' } = useParams()
  return <CitizenEntry next={`/citizen/requests/${encodeURIComponent(decodeURIComponent(code))}`} />
}

export default function CitizenLogin() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const next = useMemo(() => sanitizeCitizenNext(params.get('next')), [params])
  const existingSession = getCitizenSession()

  const [mode, setMode] = useState('login')
  const [step, setStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [seconds, setSeconds] = useState(120)

  const [registerForm, setRegisterForm] = useState({
    name: '',
    phone: '',
    nationalCode: '',
    address: '',
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (step !== 'code') return undefined
    setSeconds(120)
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [step])

  if (existingSession) return <Navigate to={next} replace />

  const finishLogin = (profile) => {
    saveCitizenProfile(profile)
    saveCitizenSession({
      name: profile.name,
      phone: formatPhone(profile.phone),
      citizenCode: profile.code || citizenProfile.code,
      loggedInAt: new Date().toISOString(),
      demo: true,
    })
    navigate(next, { replace: true })
  }

  const requestCode = (e) => {
    e.preventDefault()
    if (!isValidMobile(phone)) {
      setError('شماره موبایل را کامل و به‌صورت ۱۱ رقمی وارد کنید؛ مثال: ۰۹۱۲۳۴۵۶۷۸۹')
      return
    }
    setError('')
    setNotice(`کد تأیید نمایشی برای شماره ${formatPhone(phone)} ارسال شد.`)
    setStep('code')
  }

  const verifyCode = (e) => {
    e.preventDefault()
    if (normalizeDigits(otp) !== DEMO_OTP) {
      setError('کد تأیید درست نیست. برای ادامه، کد نمایشی ۱۲۳۴۵۶ را وارد کنید.')
      return
    }
    const isDemoPhone = normalizeDigits(phone) === normalizeDigits(citizenProfile.phone)
    finishLogin({
      ...(isDemoPhone ? citizenProfile : {}),
      name: isDemoPhone ? citizenProfile.name : 'شهروند مهریزی',
      phone: formatPhone(phone),
      email: isDemoPhone ? citizenProfile.email : '',
      address: isDemoPhone ? citizenProfile.address : '',
      code: isDemoPhone ? citizenProfile.code : 'شهروند-مهمان',
    })
  }

  const fillDemoAccount = () => {
    setError('')
    setNotice('حساب نمایشی شهروند انتخاب شد؛ کد تأیید را وارد کنید.')
    setPhone(citizenProfile.phone)
    setStep('code')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (!registerForm.name.trim()) {
      setError('نام و نام خانوادگی را وارد کنید.')
      return
    }
    if (!isValidMobile(registerForm.phone)) {
      setError('شماره موبایل ثبت‌نام را به‌صورت ۱۱ رقمی وارد کنید.')
      return
    }
    const nationalDigits = normalizeDigits(registerForm.nationalCode)
    if (nationalDigits && nationalDigits.length !== 10) {
      setError('کد ملی در صورت واردشدن باید ۱۰ رقم باشد.')
      return
    }
    setError('')
    finishLogin({
      name: registerForm.name.trim(),
      phone: formatPhone(registerForm.phone),
      email: '',
      address: registerForm.address.trim(),
      code: 'شهروند-جدید',
      memberSince: '۱۴۰۳',
    })
  }

  const resendCode = () => {
    setSeconds(120)
    setOtp('')
    setError('')
    setNotice('کد تأیید نمایشی دوباره ارسال شد.')
  }

  return (
    <div className="citizen-login-page">
      <div className="citizen-login-visual">
        <Link to="/" className="citizen-login-brand" aria-label="بازگشت به سایت اصلی شهرداری">
          <img src={publicAsset('logo.svg')} alt="" />
          <span>
            <strong>{site.name}</strong>
            <small>درگاه خدمات غیرحضوری شهروندان</small>
          </span>
        </Link>

        <div className="citizen-login-copy">
          <span className="badge badge--light"><Icon name="shield" size={16} /> پنل اختصاصی شهروند</span>
          <h1>همه خدمات شهری شما،<br />در یک پنل شخصی</h1>
          <p>
            پس از ورود، درخواست‌های ۱۳۷، قبض‌های خودرو و ملک، پرونده‌های شهرسازی و
            رزروهای تبلیغاتی شما در یک داشبورد یکپارچه نمایش داده می‌شود.
          </p>

          <ul className="citizen-login-benefits">
            <li><span><Icon name="bell" /></span><div><strong>پیگیری درخواست‌ها</strong><small>مشاهده مرحله رسیدگی هر درخواست</small></div></li>
            <li><span><Icon name="receipt" /></span><div><strong>مدیریت قبض‌ها</strong><small>عوارض خودرو، ملک و نوسازی در یک نما</small></div></li>
            <li><span><Icon name="building" /></span><div><strong>پرونده‌های شخصی</strong><small>شهرسازی، پروانه و رزرو بنر</small></div></li>
          </ul>
        </div>

        <div className="citizen-login-foot">
          <span><Icon name="phone" size={16} /> پشتیبانی ۱۳۷</span>
          <span><Icon name="pin" size={16} /> {site.address}</span>
        </div>
      </div>

      <main className="citizen-login-main">
        <div className="citizen-login-top">
          <Link to="/" className="link-more"><Icon name="arrowRight" /> بازگشت به سایت اصلی</Link>
          <span className="badge">محیط نمایشی ارائه</span>
        </div>

        <section className="citizen-login-card" aria-labelledby="citizen-login-title">
          <div className="citizen-login-head">
            <span className="portal-avatar citizen-login-avatar"><Icon name="user" size={28} /></span>
            <div>
              <h2 id="citizen-login-title">{mode === 'login' ? 'ورود به پنل شهروندان' : 'ثبت‌نام شهروند'}</h2>
              <p>{mode === 'login' ? 'با شماره موبایل و کد تأیید وارد شوید.' : 'حساب نمایشی شهروند بسازید و وارد پنل شوید.'}</p>
            </div>
          </div>

          <div className="citizen-auth-tabs" role="tablist" aria-label="شیوه ورود شهروند">
            <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); setNotice('') }}>
              ورود با کد تأیید
            </button>
            <button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'active' : ''} onClick={() => { setMode('register'); setError(''); setNotice('') }}>
              ثبت‌نام جدید
            </button>
          </div>

          {mode === 'login' && step === 'phone' && (
            <form onSubmit={requestCode} className="citizen-auth-form" noValidate>
              <div className="field">
                <label htmlFor="citizen-mobile">شماره موبایل</label>
                <input
                  id="citizen-mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
                />
                <small>کد تأیید به همین شماره پیامک می‌شود.</small>
              </div>

              <button type="submit" className="btn btn-primary citizen-auth-submit">
                دریافت کد تأیید <Icon name="send" />
              </button>

              <button type="button" className="btn btn-ghost citizen-auth-submit" onClick={fillDemoAccount}>
                <Icon name="user" /> استفاده از حساب نمایشی ارائه
              </button>
            </form>
          )}

          {mode === 'login' && step === 'code' && (
            <form onSubmit={verifyCode} className="citizen-auth-form" noValidate>
              <div className="citizen-otp-info">
                <span><Icon name="phone" /></span>
                <p>کد تأیید برای <strong>{formatPhone(phone)}</strong> ارسال شد.</p>
                <button type="button" onClick={() => { setStep('phone'); setError(''); setNotice('') }}>تغییر شماره</button>
              </div>

              <div className="field">
                <label htmlFor="citizen-otp">کد تأیید</label>
                <input
                  id="citizen-otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="۱۲۳۴۵۶"
                  className="citizen-otp-input"
                />
              </div>

              <div className="demo-code-box">
                <span>کد نمایشی ارائه</span>
                <strong>{faNum(DEMO_OTP)}</strong>
                <button type="button" onClick={() => setOtp(DEMO_OTP)}>پر کردن خودکار</button>
              </div>

              <button type="submit" className="btn btn-primary citizen-auth-submit">
                ورود به پنل شهروندی <Icon name="arrowLeft" />
              </button>

              <div className="citizen-otp-resend">
                {seconds > 0 ? (
                  <span>ارسال مجدد کد تا {faNum(seconds)} ثانیه دیگر</span>
                ) : (
                  <button type="button" onClick={resendCode}>ارسال مجدد کد</button>
                )}
              </div>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="citizen-auth-form" noValidate>
              <div className="form-grid citizen-register-grid">
                <div className="field">
                  <label htmlFor="register-name">نام و نام خانوادگی</label>
                  <input id="register-name" type="text" autoComplete="name" value={registerForm.name} onChange={(e) => setRegisterForm((f) => ({ ...f, name: e.target.value }))} placeholder="نام شهروند" />
                </div>
                <div className="field">
                  <label htmlFor="register-phone">شماره موبایل</label>
                  <input id="register-phone" type="tel" inputMode="tel" autoComplete="tel" value={registerForm.phone} onChange={(e) => setRegisterForm((f) => ({ ...f, phone: e.target.value }))} placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" />
                </div>
                <div className="field">
                  <label htmlFor="register-national">کد ملی (اختیاری در نمایشی)</label>
                  <input id="register-national" type="text" inputMode="numeric" value={registerForm.nationalCode} onChange={(e) => setRegisterForm((f) => ({ ...f, nationalCode: e.target.value }))} placeholder="۱۰ رقم" />
                </div>
                <div className="field">
                  <label htmlFor="register-address">نشانی محل سکونت</label>
                  <input id="register-address" type="text" autoComplete="street-address" value={registerForm.address} onChange={(e) => setRegisterForm((f) => ({ ...f, address: e.target.value }))} placeholder="خیابان، کوچه، پلاک" />
                </div>
              </div>
              <button type="submit" className="btn btn-primary citizen-auth-submit">
                ساخت حساب و ورود به پنل <Icon name="arrowLeft" />
              </button>
            </form>
          )}

          {notice && <p className="citizen-auth-notice is-success"><Icon name="check" size={17} /> {notice}</p>}
          {error && <p className="citizen-auth-notice is-error" role="alert"><Icon name="info" size={17} /> {error}</p>}

          <p className="citizen-login-privacy">
            <Icon name="shield" size={16} />
            در این نسخه ارائه، ورود واقعی و ارسال پیامک انجام نمی‌شود و اطلاعات فقط روی مرورگر شما ذخیره می‌شود.
          </p>
        </section>
      </main>
    </div>
  )
}
