import { Link } from 'react-router-dom'
import { publicAsset } from '../utils/assets.js'
import Icon from './Icons.jsx'
import { site } from '../data/demoData.js'
import { faNum } from './ui.jsx'
import { citizenLoginUrl } from '../pages/citizen/citizenSession.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="brand" style={{ color: '#fff' }}>
                <img src={publicAsset('logo.svg')} alt="" />
                <span className="brand-text">
                  <strong style={{ color: '#fff' }}>{site.name}</strong>
                  <small style={{ color: '#9fc9c2' }}>{site.province}</small>
                </span>
              </Link>
              <p>پورتال رسمی شهرداری مهریز؛ دروازه‌ای به خدمات شهروندی، شفافیت و اطلاع‌رسانی برای تمام شهروندان.</p>
              <div className="footer-social">
                <a href={site.social.telegram} target="_blank" rel="noreferrer" aria-label="تلگرام"><Icon name="telegram" /></a>
                <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="اینستاگرام"><Icon name="instagram" /></a>
                <a href={site.social.website} target="_blank" rel="noreferrer" aria-label="وب‌سایت"><Icon name="globe" /></a>
              </div>
            </div>

            <div>
              <h4>دسترسی سریع</h4>
              <div className="footer-links">
                <Link to="/news"><Icon name="arrowLeft" size={16} /> اخبار و اطلاع‌رسانی</Link>
                <Link to="/about"><Icon name="arrowLeft" size={16} /> معرفی و ساختار</Link>
                <Link to="/council"><Icon name="arrowLeft" size={16} /> شورای اسلامی شهر</Link>
                <Link to="/announcements"><Icon name="arrowLeft" size={16} /> آگهی‌ها</Link>
                <Link to="/transparency"><Icon name="arrowLeft" size={16} /> شفافیت</Link>
                <Link to="/search"><Icon name="arrowLeft" size={16} /> جست‌وجوی سایت</Link>
              </div>
            </div>

            <div>
              <h4>خدمات شهروندی</h4>
              <div className="footer-links">
                <Link to={citizenLoginUrl('/citizen/requests/new')}><Icon name="arrowLeft" size={16} /> سامانه ۱۳۷</Link>
                <Link to="/street-naming"><Icon name="arrowLeft" size={16} /> نام‌گذاری معابر</Link>
                <Link to={citizenLoginUrl('/citizen/banners')}><Icon name="arrowLeft" size={16} /> بنر و تبلیغات محیطی</Link>
                <Link to="/city-map"><Icon name="arrowLeft" size={16} /> نقشه جامع شهر</Link>
                <Link to={citizenLoginUrl('/citizen')}><Icon name="arrowLeft" size={16} /> پنل شهروندان</Link>
                <Link to={citizenLoginUrl('/citizen/bills/car')}><Icon name="arrowLeft" size={16} /> عوارض خودرو</Link>
                <Link to={citizenLoginUrl('/citizen/bills/property')}><Icon name="arrowLeft" size={16} /> عوارض ملک</Link>
                <Link to={citizenLoginUrl('/citizen/permits')}><Icon name="arrowLeft" size={16} /> شهرسازی و پروانه</Link>
                <Link to="/day-night-market"><Icon name="arrowLeft" size={16} /> روز و شب بازار</Link>
                <Link to="/announcements"><Icon name="arrowLeft" size={16} /> مناقصه و مزایده</Link>
                <Link to="/council"><Icon name="arrowLeft" size={16} /> مصوبات شورا</Link>
                <Link to="/transparency"><Icon name="arrowLeft" size={16} /> درخواست اطلاعات</Link>
              </div>
            </div>

            <div>
              <h4>تماس با ما</h4>
              <div className="footer-links">
                <span style={{ color: '#bfe3dd' }}><Icon name="phone" size={16} /> {site.phone}</span>
                <span style={{ color: '#bfe3dd' }}><Icon name="bell" size={16} /> سامانه ۱۳۷: {site.emergency}</span>
                <span style={{ color: '#bfe3dd' }}><Icon name="pin" size={16} /> {site.address}</span>
                <span style={{ color: '#bfe3dd' }}><Icon name="mail" size={16} /> {site.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {faNum(year)} {site.name} — تمامی حقوق محفوظ است.</span>
          <span>طراحی بومی · واکنش‌گرا · دسترس‌پذیر</span>
        </div>
      </div>
    </footer>
  )
}
