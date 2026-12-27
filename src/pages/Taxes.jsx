import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, Tabs, Stepper, FactList, StatusBadge, Callout, faNum, faPrice } from '../components/ui.jsx'
import { vehicles, properties } from '../data/demoData.js'

const toFaDigits = (value) => String(value || '').replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
const normalizeKey = (value) => toFaDigits(value).replace(/[\s‌]/g, '').replace(/ي/g, 'ی').replace(/ك/g, 'ک')
const digitsKey = (value) => toFaDigits(value).replace(/[^۰-۹]/g, '')
const billTotal = (bill) => bill.principal + bill.penalty + bill.serviceFee
const isPaidBill = (bill, paidIds) => paidIds.has(bill.id) || bill.status === 'پرداخت شده'

function BillSelector({ bills, selectedIds, onToggle, paidIds }) {
  return (
    <div className="bill-list" role="group" aria-label="قبض‌های قابل پرداخت">
      {bills.map((bill) => {
        const paid = isPaidBill(bill, paidIds)
        return (
          <label key={bill.id} className={'bill-row' + (paid ? ' is-paid' : '')}>
            <input
              type="checkbox"
              checked={paid || selectedIds.has(bill.id)}
              disabled={paid}
              onChange={() => onToggle(bill.id)}
            />
            <span className="bill-main">
              <strong>{bill.title}</strong>
              <small>سررسید: {bill.due} · جریمه: {faPrice(bill.penalty)} تومان</small>
            </span>
            <span className="bill-side">
              <strong>{faPrice(billTotal(bill))} تومان</strong>
              <StatusBadge status={paid ? 'پرداخت شده' : bill.status} />
            </span>
          </label>
        )
      })}
    </div>
  )
}

function PaymentSummary({ bills, selectedIds, paidIds }) {
  const selected = bills.filter((b) => selectedIds.has(b.id) && !isPaidBill(b, paidIds))
  const principal = selected.reduce((sum, b) => sum + b.principal, 0)
  const penalty = selected.reduce((sum, b) => sum + b.penalty, 0)
  const service = selected.reduce((sum, b) => sum + b.serviceFee, 0)
  return (
    <div className="price-box">
      <h3 style={{ fontSize: '1.05rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon name="wallet" /> خلاصه پرداخت
      </h3>
      <div className="price-row"><span>تعداد قبض انتخاب‌شده</span><span>{faNum(selected.length)} قبض</span></div>
      <div className="price-row"><span>اصل عوارض</span><span>{faPrice(principal)} تومان</span></div>
      <div className="price-row"><span>جریمه تأخیر</span><span>{faPrice(penalty)} تومان</span></div>
      <div className="price-row"><span>هزینه خدمات</span><span>{faPrice(service)} تومان</span></div>
      <div className="price-row total"><span>مبلغ قابل پرداخت</span><span>{faPrice(principal + penalty + service)} تومان</span></div>
    </div>
  )
}

function ReceiptBox({ receipt, onReset }) {
  if (!receipt) return null
  return (
    <div className="success-box receipt-box">
      <span className="ic"><Icon name="check" /></span>
      <div>
        <strong>پرداخت نمایشی با موفقیت ثبت شد</strong>
        <p>
          کد رسید: <strong style={{ color: 'var(--primary-700)' }}>{receipt.code}</strong> —
          مبلغ {faPrice(receipt.total)} تومان بابت {faNum(receipt.count)} قبض در این قالب نمایشی پرداخت شد.
        </p>
        <div className="mt-2" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
            <Icon name="doc" /> چاپ رسید
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
            <Icon name="arrowRight" /> استعلام قبض دیگر
          </button>
        </div>
      </div>
    </div>
  )
}

function useBillPayment(bills) {
  const [selectedIds, setSelectedIds] = useState(() => new Set())
  const [paidIds, setPaidIds] = useState(() => new Set())
  const [receipt, setReceipt] = useState(null)

  const selectUnpaid = (items) => {
    setSelectedIds(new Set(items.filter((b) => b.status !== 'پرداخت شده').map((b) => b.id)))
    setReceipt(null)
  }

  const toggle = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const pay = () => {
    const selected = bills.filter((b) => selectedIds.has(b.id) && !paidIds.has(b.id) && b.status !== 'پرداخت شده')
    if (!selected.length) return
    setPaidIds((prev) => new Set([...prev, ...selected.map((b) => b.id)]))
    setReceipt({
      code: 'رسید-۱۴۰۳-' + faNum(2000 + Math.floor(Math.random() * 800)),
      total: selected.reduce((sum, b) => sum + billTotal(b), 0),
      count: selected.length,
    })
    setSelectedIds(new Set())
  }

  return { selectedIds, paidIds, receipt, selectUnpaid, toggle, pay, setReceipt }
}

export function CarTaxPage({ embedded = false } = {}) {
  const [tab, setTab] = useState('inquiry')
  const [plate, setPlate] = useState('')
  const [nationalCode, setNationalCode] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(false)
  const allBills = useMemo(() => vehicles.flatMap((v) => v.bills), [])
  const payment = useBillPayment(result?.bills || allBills)

  const tabs = [
    { key: 'inquiry', label: 'استعلام و پرداخت' },
    { key: 'bills', label: 'قبض‌های خودروها', count: allBills.length },
    { key: 'guide', label: 'راهنما' },
  ]

  const search = (value = plate) => {
    const key = normalizeKey(value)
    const found = vehicles.find((v) => normalizeKey(v.plateKey) === key)
    setResult(found || null)
    setError(!found)
    if (found) payment.selectUnpaid(found.bills)
  }

  const submit = (e) => {
    e.preventDefault()
    search()
  }

  return (
    <>
      {!embedded && (
        <PageHero
          title="سامانه پرداخت عوارض خودرو"
          text="با وارد کردن شماره پلاک، قبض‌های عوارض خودرو را مشاهده، مبلغ نهایی را بررسی و پرداخت نمایشی را در قالب تجربه کنید."
          crumb={[{ label: 'خانه', to: '/' }, { label: 'خدمات الکترونیک', to: '/citizen-login' }, { label: 'عوارض خودرو' }]}
        />
      )}

      <section className={"section" + (embedded ? " citizen-embedded-section" : "")}>
        <div className="container">
          <Stepper steps={[
            { title: 'استعلام پلاک', text: 'مشاهده خودرو و قبض‌ها' },
            { title: 'بررسی مبلغ', text: 'اصل عوارض و جریمه احتمالی' },
            { title: 'پرداخت نمایشی', text: 'ثبت رسید در قالب' },
            { title: 'دریافت رسید', text: 'چاپ و پیگیری رسید' },
          ]} />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />

          {tab === 'inquiry' && (
            <div className="detail-layout fade-up">
              <div>
                <form className="form-card" onSubmit={submit}>
                  <h2 style={{ fontSize: '1.2rem', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="car" /> استعلام با شماره پلاک
                  </h2>
                  <p className="text-muted" style={{ fontWeight: 600, marginBottom: 18 }}>
                    برای مشاهده نمونه، یکی از پلاک‌های نمایشی زیر را انتخاب کنید یا پلاک را کامل وارد نمایید.
                  </p>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="plate">شماره پلاک خودرو</label>
                      <input id="plate" type="text" value={plate} onChange={(e) => setPlate(e.target.value)} placeholder="مثال: ۳۴ب۵۶۷۸۹" />
                    </div>
                    <div className="field">
                      <label htmlFor="car-national">کد ملی مالک (نمایشی)</label>
                      <input id="car-national" type="text" value={nationalCode} onChange={(e) => setNationalCode(e.target.value)} placeholder="۴۴۲۰****۱۲۳" />
                    </div>
                  </div>
                  <div className="sample-row" aria-label="پلاک‌های نمونه">
                    {vehicles.map((v) => (
                      <button key={v.id} type="button" className="filter-btn" onClick={() => { setPlate(v.plateKey); search(v.plateKey) }}>
                        {v.plate}
                      </button>
                    ))}
                  </div>
                  <button type="submit" className="btn btn-primary mt-2">
                    <Icon name="search" /> استعلام قبض‌ها
                  </button>
                  {error && (
                    <p className="mt-2" style={{ color: '#b91c1c', fontWeight: 700 }}>
                      خودرویی با این پلاک در داده نمایشی یافت نشد. یکی از پلاک‌های نمونه را انتخاب کنید.
                    </p>
                  )}
                </form>

                {result && (
                  <div className="article-card mt-3">
                    <div className="article-body article-body--detail">
                      <div className="detail-title-row">
                        <span className="badge">مشخصات خودرو</span>
                        <span className="code-text">شهر: {result.city}</span>
                      </div>
                      <h1>{result.plate}</h1>
                      <div className="card-meta article-meta">
                        <span><Icon name="car" size={16} /> {result.type}</span>
                        <span>مدل {result.model}</span>
                        <span>رنگ {result.color}</span>
                      </div>
                      <FactList items={[
                        { label: 'مالک', value: result.owner },
                        { label: 'کد ملی', value: result.nationalCode },
                        { label: 'شماره شناسایی خودرو', value: result.vin },
                        { label: 'پلاک', value: result.plate },
                      ]} />
                      <h2 className="mt-3" style={{ fontSize: '1.15rem' }}>قبض‌های عوارض</h2>
                      <BillSelector bills={result.bills} selectedIds={payment.selectedIds} onToggle={payment.toggle} paidIds={payment.paidIds} />
                      <ReceiptBox receipt={payment.receipt} onReset={() => { payment.setReceipt(null); setResult(null) }} />
                    </div>
                  </div>
                )}
              </div>

              <aside className="detail-sidebar">
                <PaymentSummary bills={result?.bills || allBills} selectedIds={payment.selectedIds} paidIds={payment.paidIds} />
                <button type="button" className="btn btn-primary" onClick={payment.pay} disabled={!result || payment.selectedIds.size === 0}>
                  <Icon name="wallet" /> پرداخت آنلاین نمایشی
                </button>
                <Callout icon="info" title="توجه به قالب نمایشی">
                  این صفحه فقط الگوی فرانت‌اند سامانه است؛ هیچ پرداخت یا تراکنش واقعی انجام نمی‌شود و اطلاعات خودروها داده نمایشی‌اند.
                </Callout>
                <div className="detail-panel">
                  <h2>مدارک لازم</h2>
                  <ul className="check-list">
                    <li><Icon name="check" size={18} /><span>شماره پلاک خودرو</span></li>
                    <li><Icon name="check" size={18} /><span>کد ملی مالک برای استعلام نهایی</span></li>
                    <li><Icon name="check" size={18} /><span>رسید پرداخت برای پیگیری‌های بعدی</span></li>
                  </ul>
                </div>
              </aside>
            </div>
          )}

          {tab === 'bills' && (
            <div className="table-wrap fade-up">
              <table className="data">
                <thead><tr><th>پلاک</th><th>خودرو</th><th>عنوان قبض</th><th>سررسید</th><th>مبلغ قابل پرداخت</th><th>وضعیت</th><th>اقدام</th></tr></thead>
                <tbody>
                  {vehicles.flatMap((v) => v.bills.map((b) => ({ vehicle: v, bill: b }))).map(({ vehicle, bill }) => {
                    const paid = payment.paidIds.has(bill.id) || bill.status === 'پرداخت شده'
                    return (
                      <tr key={bill.id}>
                        <td><strong>{vehicle.plate}</strong></td>
                        <td>{vehicle.type} · {vehicle.model}</td>
                        <td>{bill.title}</td>
                        <td className="muted">{bill.due}</td>
                        <td>{faPrice(billTotal(bill))} تومان</td>
                        <td><StatusBadge status={paid ? 'پرداخت شده' : bill.status} /></td>
                        <td>
                          <button type="button" className="dl-link" onClick={() => { setPlate(vehicle.plateKey); setTab('inquiry'); search(vehicle.plateKey) }}>
                            مشاهده خودرو <Icon name="arrowLeft" size={15} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'guide' && (
            <div className="grid grid-3 fade-up">
              <div className="card" style={{ padding: 22 }}><h3>۱. استعلام</h3><p className="text-muted mt-1">شماره پلاک را وارد کنید تا قبض‌های سال جاری و سوابق پرداخت نمایش داده شود.</p></div>
              <div className="card" style={{ padding: 22 }}><h3>۲. بررسی مبلغ</h3><p className="text-muted mt-1">اصل عوارض، جریمه تأخیر احتمالی و هزینه خدمات در خلاصه پرداخت جداگانه نمایش داده می‌شود.</p></div>
              <div className="card" style={{ padding: 22 }}><h3>۳. رسید</h3><p className="text-muted mt-1">پس از پرداخت نمایشی، کد رسید صادر می‌شود و می‌توانید آن را چاپ کنید.</p></div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function PropertyTaxPage({ embedded = false } = {}) {
  const [tab, setTab] = useState('inquiry')
  const [renewalCode, setRenewalCode] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(false)
  const allBills = useMemo(() => properties.flatMap((p) => p.bills), [])
  const payment = useBillPayment(result?.bills || allBills)

  const tabs = [
    { key: 'inquiry', label: 'استعلام و پرداخت' },
    { key: 'properties', label: 'املاک من', count: properties.length },
    { key: 'guide', label: 'تعرفه و راهنما' },
  ]

  const search = (value = renewalCode) => {
    const key = digitsKey(value)
    const found = properties.find((p) => digitsKey(p.renewalKey) === key)
    setResult(found || null)
    setError(!found)
    if (found) payment.selectUnpaid(found.bills)
  }

  const submit = (e) => {
    e.preventDefault()
    search()
  }

  return (
    <>
      {!embedded && (
        <PageHero
          title="عوارض ملک و نوسازی"
          text="قبض‌های نوسازی، پسماند و خدمات شهری ملک را با کد نوسازی استعلام و مبلغ نهایی را قبل از پرداخت بررسی کنید."
          crumb={[{ label: 'خانه', to: '/' }, { label: 'خدمات الکترونیک', to: '/citizen-login' }, { label: 'عوارض ملک' }]}
        />
      )}

      <section className={"section" + (embedded ? " citizen-embedded-section" : "")}>
        <div className="container">
          <Stepper steps={[
            { title: 'استعلام ملک', text: 'با کد نوسازی' },
            { title: 'مشاهده قبض‌ها', text: 'نوسازی، پسماند و خدمات' },
            { title: 'پرداخت نمایشی', text: 'انتخاب قبض‌های قابل پرداخت' },
            { title: 'رسید پرداخت', text: 'کد رسید و چاپ' },
          ]} />
          <Tabs tabs={tabs} active={tab} onChange={setTab} />

          {tab === 'inquiry' && (
            <div className="detail-layout fade-up">
              <div>
                <form className="form-card" onSubmit={submit}>
                  <h2 style={{ fontSize: '1.2rem', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="receipt" /> استعلام با کد نوسازی
                  </h2>
                  <p className="text-muted" style={{ fontWeight: 600, marginBottom: 18 }}>
                    برای مشاهده نمونه، یکی از کدهای نوسازی زیر را انتخاب کنید.
                  </p>
                  <div className="field">
                    <label htmlFor="renewalCode">کد نوسازی ملک</label>
                    <input id="renewalCode" type="text" value={renewalCode} onChange={(e) => setRenewalCode(e.target.value)} placeholder="مثال: ۱۰-۰۳-۴۵۶۷" />
                  </div>
                  <div className="sample-row" aria-label="کدهای نوسازی نمونه">
                    {properties.map((p) => (
                      <button key={p.id} type="button" className="filter-btn" onClick={() => { setRenewalCode(p.renewalCode); search(p.renewalCode) }}>
                        {p.renewalCode}
                      </button>
                    ))}
                  </div>
                  <button type="submit" className="btn btn-primary mt-2">
                    <Icon name="search" /> استعلام قبض‌ها
                  </button>
                  {error && (
                    <p className="mt-2" style={{ color: '#b91c1c', fontWeight: 700 }}>
                      ملکی با این کد نوسازی در داده نمایشی یافت نشد. یکی از کدهای نمونه را انتخاب کنید.
                    </p>
                  )}
                </form>

                {result && (
                  <div className="article-card mt-3">
                    <div className="article-body article-body--detail">
                      <div className="detail-title-row">
                        <span className="badge">{result.usage}</span>
                        <span className="code-text">کد نوسازی {result.renewalCode}</span>
                      </div>
                      <h1>{result.address}</h1>
                      <div className="card-meta article-meta">
                        <span><Icon name="pin" size={16} /> {result.address}</span>
                        <span>مساحت {faNum(result.area)} مترمربع</span>
                        <span>{result.floors}</span>
                      </div>
                      <FactList items={[
                        { label: 'مالک', value: result.owner },
                        { label: 'پلاک ثبتی', value: result.deedPlate },
                        { label: 'کاربری', value: result.usage },
                        { label: 'کد نوسازی', value: result.renewalCode },
                      ]} />
                      <h2 className="mt-3" style={{ fontSize: '1.15rem' }}>قبض‌های ملک</h2>
                      <BillSelector bills={result.bills} selectedIds={payment.selectedIds} onToggle={payment.toggle} paidIds={payment.paidIds} />
                      <ReceiptBox receipt={payment.receipt} onReset={() => { payment.setReceipt(null); setResult(null) }} />
                    </div>
                  </div>
                )}
              </div>

              <aside className="detail-sidebar">
                <PaymentSummary bills={result?.bills || allBills} selectedIds={payment.selectedIds} paidIds={payment.paidIds} />
                <button type="button" className="btn btn-primary" onClick={payment.pay} disabled={!result || payment.selectedIds.size === 0}>
                  <Icon name="wallet" /> پرداخت آنلاین نمایشی
                </button>
                <Callout icon="info" title="توجه به قالب نمایشی">
                  این صفحه فقط الگوی فرانت‌اند سامانه است؛ هیچ پرداخت واقعی انجام نمی‌شود و قبض‌ها داده نمایشی‌اند.
                </Callout>
                <div className="detail-panel">
                  <h2>خدمات مرتبط</h2>
                  <div className="related-text-list">
                    <Link to="/citizen/bills/car" className="related-text-item"><strong>عوارض خودرو</strong><span>استعلام و پرداخت قبض خودرو</span></Link>
                    <Link to="/citizen/permits" className="related-text-item"><strong>شهرسازی و پروانه</strong><span>استعلام ملک و پیگیری درخواست</span></Link>
                    <Link to="/citizen" className="related-text-item"><strong>درگاه شهروندی</strong><span>مشاهده همه قبض‌ها و درخواست‌ها</span></Link>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {tab === 'properties' && (
            <div className="table-wrap fade-up">
              <table className="data">
                <thead><tr><th>کد نوسازی</th><th>نشانی</th><th>کاربری</th><th>مساحت</th><th>قبض پرداخت‌نشده</th><th>اقدام</th></tr></thead>
                <tbody>
                  {properties.map((p) => {
                    const unpaid = p.bills.filter((b) => b.status !== 'پرداخت شده')
                    return (
                      <tr key={p.id}>
                        <td><strong>{p.renewalCode}</strong></td>
                        <td>{p.address}</td>
                        <td><span className="badge">{p.usage}</span></td>
                        <td className="muted">{faNum(p.area)} مترمربع</td>
                        <td>{faNum(unpaid.length)} قبض · {faPrice(unpaid.reduce((sum, b) => sum + billTotal(b), 0))} تومان</td>
                        <td>
                          <button type="button" className="dl-link" onClick={() => { setRenewalCode(p.renewalCode); setTab('inquiry'); search(p.renewalCode) }}>
                            مشاهده ملک <Icon name="arrowLeft" size={15} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'guide' && (
            <div className="fade-up">
              <div className="table-wrap">
                <table className="data">
                  <thead><tr><th>کاربری</th><th>مبنای محاسبه در قالب</th><th>قبض‌های رایج</th><th>توضیح</th></tr></thead>
                  <tbody>
                    <tr><td><strong>مسکونی</strong></td><td>مساحت و موقعیت ملک</td><td>نوسازی، پسماند، خدمات ایمنی</td><td className="muted">تعرفه نهایی در سامانه واقعی بر اساس مصوبات سالانه محاسبه می‌شود.</td></tr>
                    <tr><td><strong>تجاری</strong></td><td>مساحت، نوع فعالیت و موقعیت</td><td>کسب و پیشه، پسماند تجاری</td><td className="muted">قبض کسب و پیشه جدا از عوارض نوسازی ملک نمایش داده می‌شود.</td></tr>
                    <tr><td><strong>اداری</strong></td><td>مساحت و کاربری ثبت‌شده</td><td>نوسازی، خدمات شهری</td><td className="muted">تغییر کاربری نیازمند استعلام شهرسازی است.</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-3">
                <Callout icon="info" title="معافیت‌ها و تخفیف‌ها">
                  در نسخه واقعی، شرایط معافیت و تخفیف بر اساس مصوبات شورا و مدارک ارائه‌شده اعمال می‌شود. در این قالب فقط ساختار نمایش قبض و پرداخت آزمایشی پیاده شده است.
                </Callout>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
