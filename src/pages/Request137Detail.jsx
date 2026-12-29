import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, FactList, StatusBadge } from '../components/ui.jsx'
import { requests137 } from '../data/demoData.js'
import { getLocalCitizenRequests } from './citizen/citizenSession.js'
import NotFound from './NotFound.jsx'

const steps = ['ثبت درخواست', 'بررسی در واحد مربوطه', 'اقدام و اجرا', 'پاسخ نهایی به شهروند']

function stepIndex(status) {
  if (status === 'پاسخ داده شد') return 4
  if (status === 'ارجاع به واحد') return 3
  return 2
}

export default function Request137Detail({ embedded = false } = {}) {
  const { code } = useParams()
  const decodedCode = decodeURIComponent(code || '')
  const allRequests = [...getLocalCitizenRequests(), ...requests137.filter((r) => !getLocalCitizenRequests().some((local) => local.code === r.code))]
  const item = allRequests.find((r) => r.code === decodedCode)
  const basePath = embedded ? '/citizen/requests' : '/citizen137'

  useEffect(() => {
    if (item) document.title = `درخواست ${item.code} | شهرداری مهریز`
    return () => { document.title = 'شهرداری مهریز | پورتال رسمی' }
  }, [item])

  if (!item) return embedded ? (
    <div className="citizen-page">
      <section className="citizen-empty">
        <span><Icon name="ticket" size={30} /></span>
        <h2>درخواست یافت نشد</h2>
        <p>کد رهگیری واردشده در داده نمایشی پنل پیدا نشد.</p>
        <Link to="/citizen/requests" className="btn btn-primary btn-sm">بازگشت به درخواست‌های من</Link>
      </section>
    </div>
  ) : <NotFound />

  const currentStep = stepIndex(item.status)
  const related = allRequests.filter((r) => r.code !== item.code).slice(0, 3)

  return (
    <>
      {!embedded && (
        <PageHero
          title="جزئیات درخواست ۱۳۷"
          text="مشاهده وضعیت، مسیر رسیدگی و مشخصات درخواست شهروندی"
          crumb={[
            { label: 'خانه', to: '/' },
            { label: 'سامانه ۱۳۷', to: '/citizen137' },
            { label: item.code },
          ]}
        />
      )}

      <section className={"section" + (embedded ? " citizen-embedded-section" : "")}>
        <div className="container">
          <div className="detail-layout">
            <article className="article-card">
              <div className="article-body article-body--detail">
                <div className="detail-title-row">
                  <span className="badge">{item.type}</span>
                  <StatusBadge status={item.status} />
                </div>
                <h1>{item.subject}</h1>
                <p className="article-lead">
                  درخواست شهروندی با کد رهگیری {item.code} در تاریخ {item.date} ثبت شده و در مسیر رسیدگی سامانه ۱۳۷ قرار دارد.
                </p>

                <div className="timeline request-timeline">
                  {steps.map((step, i) => {
                    const done = i < currentStep
                    const current = i === currentStep - 1
                    return (
                      <div className="timeline-item" key={step} style={{ opacity: done ? 1 : 0.5 }}>
                        <div className="t-date">{done ? (current ? 'مرحله فعلی' : 'انجام شده') : 'در انتظار'}</div>
                        <div className="t-title">{step}</div>
                      </div>
                    )
                  })}
                </div>

                <div className="article-actions">
                  <Link to={basePath} className="btn btn-ghost btn-sm">
                    <Icon name="arrowRight" /> بازگشت به سامانه ۱۳۷
                  </Link>
                  <Link to={basePath} className="btn btn-primary btn-sm">
                    پیگیری با کد رهگیری <Icon name="arrowLeft" />
                  </Link>
                </div>
              </div>
            </article>

            <aside className="detail-sidebar">
              <div className="detail-panel">
                <h2>مشخصات درخواست</h2>
                <FactList
                  items={[
                    { label: 'کد رهگیری', value: item.code },
                    { label: 'نوع درخواست', value: item.type },
                    { label: 'موضوع', value: item.subject },
                    { label: 'تاریخ ثبت', value: item.date },
                    { label: 'وضعیت', value: <StatusBadge status={item.status} /> },
                    { label: 'نشانی', value: item.address },
                  ]}
                />
              </div>

              <div className="detail-panel">
                <h2>درخواست‌های اخیر</h2>
                <div className="related-text-list">
                  {related.map((r) => (
                    <Link key={r.code} to={`${basePath}/${encodeURIComponent(r.code)}`} className="related-text-item">
                      <strong>{r.subject}</strong>
                      <span>{r.code} · {r.date}</span>
                      <StatusBadge status={r.status} />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
