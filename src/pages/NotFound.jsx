import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div className="container">
        <div style={{ fontSize: '5rem', fontWeight: 800, color: 'var(--primary-600)', lineHeight: 1 }}>۴۰۴</div>
        <h1 style={{ fontSize: '1.8rem', margin: '10px 0' }}>صفحه مورد نظر یافت نشد</h1>
        <p className="text-muted lead" style={{ maxWidth: 460, margin: '0 auto 24px' }}>
          ممکن است آدرس تغییر کرده یا صفحه حذف شده باشد. از طریق منوی اصلی به بخش‌های مختلف بروید.
        </p>
        <Link to="/" className="btn btn-primary"><Icon name="home" /> بازگشت به صفحه اصلی</Link>
      </div>
    </section>
  )
}
