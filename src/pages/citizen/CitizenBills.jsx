import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icons.jsx'
import { StatusBadge, faNum, faPrice } from '../../components/ui.jsx'
import { allCitizenBills, overdueCitizenBills, unpaidCitizenBills } from './citizenData.js'

const filters = [
  { key: 'all', label: 'همه قبض‌ها' },
  { key: 'unpaid', label: 'پرداخت‌نشده‌ها' },
  { key: 'car', label: 'عوارض خودرو' },
  { key: 'property', label: 'عوارض ملک' },
  { key: 'paid', label: 'پرداخت‌شده‌ها' },
]

export default function CitizenBills() {
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => allCitizenBills.filter((bill) => {
    if (filter === 'all') return true
    if (filter === 'unpaid') return bill.status !== 'پرداخت شده'
    if (filter === 'paid') return bill.status === 'پرداخت شده'
    return bill.kind === filter
  }), [filter])

  const paidCount = allCitizenBills.filter((bill) => bill.status === 'پرداخت شده').length
  const unpaidTotal = unpaidCitizenBills.reduce((sum, bill) => sum + bill.amount, 0)
  const overdueTotal = overdueCitizenBills.reduce((sum, bill) => sum + bill.amount, 0)

  return (
    <div className="citizen-page fade-up">
      <section className="citizen-page-head">
        <div>
          <span className="badge"><Icon name="wallet" size={15} /> امور مالی شهروند</span>
          <h1>قبض‌ها و پرداخت‌ها</h1>
          <p>قبض‌های عوارض خودرو و ملک شما در یک نما؛ برای مشاهده جزئیات و پرداخت نمایشی وارد سامانه مربوط شوید.</p>
        </div>
        <div className="citizen-page-head-actions">
          <Link to="/citizen/bills/car" className="btn btn-primary btn-sm"><Icon name="car" /> عوارض خودرو</Link>
          <Link to="/citizen/bills/property" className="btn btn-ghost btn-sm"><Icon name="receipt" /> عوارض ملک</Link>
        </div>
      </section>

      <section className="citizen-mini-stats citizen-mini-stats--4" aria-label="خلاصه قبض‌ها">
        <div><strong>{faNum(allCitizenBills.length)}</strong><span>کل قبض‌های حساب</span></div>
        <div><strong>{faNum(unpaidCitizenBills.length)}</strong><span>در انتظار پرداخت</span></div>
        <div><strong>{faPrice(unpaidTotal)}</strong><span>مبلغ کل پرداخت‌نشده (تومان)</span></div>
        <div><strong>{faNum(overdueCitizenBills.length)}</strong><span>سررسید شده · {faPrice(overdueTotal)} تومان</span></div>
      </section>

      <div className="citizen-bill-shortcuts">
        <Link to="/citizen/bills/car" className="citizen-bill-shortcut">
          <span><Icon name="car" /></span>
          <div><strong>پرداخت عوارض خودرو</strong><small>استعلام با پلاک و انتخاب قبض‌ها</small></div>
          <Icon name="arrowLeft" />
        </Link>
        <Link to="/citizen/bills/property" className="citizen-bill-shortcut">
          <span><Icon name="receipt" /></span>
          <div><strong>پرداخت عوارض ملک و نوسازی</strong><small>استعلام با کد نوسازی و مشاهده تعرفه</small></div>
          <Icon name="arrowLeft" />
        </Link>
        <div className="citizen-bill-shortcut is-note">
          <span><Icon name="shield" /></span>
          <div><strong>پرداخت نمایشی</strong><small>در این قالب هیچ تراکنش واقعی یا اتصال بانکی انجام نمی‌شود.</small></div>
        </div>
      </div>

      <div className="citizen-toolbar">
        <div className="filter-group" role="group" aria-label="فیلتر قبض‌ها">
          {filters.map((item) => (
            <button key={item.key} type="button" className={'filter-btn' + (filter === item.key ? ' active' : '')} onClick={() => setFilter(item.key)}>
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-muted citizen-toolbar-note">{faNum(filtered.length)} قبض · {faNum(paidCount)} پرداخت‌شده</span>
      </div>

      {filtered.length ? (
        <section className="citizen-bill-list" aria-label="فهرست قبض‌ها">
          {filtered.map((bill) => (
            <article key={bill.id} className="citizen-bill-card">
              <span className="citizen-bill-icon"><Icon name={bill.kind === 'car' ? 'car' : 'receipt'} /></span>
              <div className="citizen-bill-main">
                <div className="citizen-bill-top">
                  <strong>{bill.title}</strong>
                  <StatusBadge status={bill.status} />
                </div>
                <span>{bill.kindLabel} · {bill.reference}</span>
                <small>{bill.detail} · سررسید {bill.due}</small>
              </div>
              <div className="citizen-bill-side">
                <strong>{faPrice(bill.amount)}</strong>
                <span>تومان</span>
                {bill.status !== 'پرداخت شده' ? (
                  <Link to={bill.to} className="btn btn-primary btn-sm"><Icon name="wallet" /> پرداخت</Link>
                ) : (
                  <Link to={bill.to} className="link-more">مشاهده رسید <Icon name="arrowLeft" size={16} /></Link>
                )}
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="citizen-empty">
          <span><Icon name="receipt" size={30} /></span>
          <h2>قبضی در این دسته نیست</h2>
          <p>فیلتر دیگری را انتخاب کنید.</p>
        </section>
      )}
    </div>
  )
}
