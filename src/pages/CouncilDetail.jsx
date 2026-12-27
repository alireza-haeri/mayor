import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, FactList } from '../components/ui.jsx'
import { council } from '../data/demoData.js'
import NotFound from './NotFound.jsx'

function useTitle(title) {
  useEffect(() => {
    if (title) document.title = `${title} | شهرداری مهریز`
    return () => { document.title = 'شهرداری مهریز | پورتال رسمی' }
  }, [title])
}

export function DecisionDetail() {
  const { id } = useParams()
  const item = council.decisions.find((d) => d.id === id)
  useTitle(item?.title)
  if (!item) return <NotFound />

  const related = council.decisions.filter((d) => d.id !== item.id).slice(0, 3)
  const body = item.body?.length ? item.body : [
    item.summary || item.title,
    'این مصوبه پس از بررسی در کمیسیون‌های تخصصی شورا و در جلسه علنی به تصویب رسیده است.',
    'گزارش اجرای مصوبه و نتایج آن از طریق بخش اطلاع‌رسانی شورا و شهرداری به شهروندان اعلام می‌شود.',
  ]

  return (
    <>
      <PageHero
        title="جزئیات مصوبه شورا"
        text="متن و مشخصات مصوبه، نتیجه رأی‌گیری و مصوبات مرتبط"
        crumb={[
          { label: 'خانه', to: '/' },
          { label: 'شورای اسلامی شهر', to: '/council' },
          { label: 'مصوبات' },
          { label: item.code },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <article className="article-card">
              <div className="article-body article-body--detail">
                <div className="detail-title-row">
                  <span className="badge">{item.cat}</span>
                  <span className="code-text">شماره مصوبه {item.code}</span>
                </div>
                <h1>{item.title}</h1>
                <div className="card-meta article-meta">
                  <span><Icon name="calendar" size={16} /> {item.date}</span>
                  <span><Icon name="gavel" size={16} /> مصوبه شورای اسلامی شهر مهریز</span>
                </div>
                {item.summary && <p className="article-lead">{item.summary}</p>}
                {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

                {item.votes && (
                  <div className="vote-box" aria-label="نتیجه رأی‌گیری">
                    <div><strong>{item.votes.for}</strong><span>موافق</span></div>
                    <div><strong>{item.votes.against}</strong><span>مخالف</span></div>
                    <div><strong>{item.votes.abstain}</strong><span>بدون رأی</span></div>
                  </div>
                )}

                <div className="article-actions">
                  <Link to="/council" className="btn btn-ghost btn-sm">
                    <Icon name="arrowRight" /> بازگشت به شورای شهر
                  </Link>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
                    <Icon name="doc" /> چاپ مصوبه
                  </button>
                </div>
              </div>
            </article>

            <aside className="detail-sidebar">
              <div className="detail-panel">
                <h2>مشخصات مصوبه</h2>
                <FactList
                  items={[
                    { label: 'شماره مصوبه', value: item.code },
                    { label: 'موضوع', value: item.cat },
                    { label: 'تاریخ تصویب', value: item.date },
                    { label: 'مرجع تصویب', value: 'شورای اسلامی شهر مهریز' },
                  ]}
                />
              </div>
              <div className="detail-panel">
                <h2>مصوبات مرتبط</h2>
                <div className="related-text-list">
                  {related.map((d) => (
                    <Link key={d.id} to={`/council/decisions/${d.id}`} className="related-text-item">
                      <strong>{d.title}</strong>
                      <span>{d.code} · {d.date} · {d.cat}</span>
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

export function LawDetail() {
  const { id } = useParams()
  const item = council.laws.find((l) => l.id === id)
  useTitle(item?.title)
  if (!item) return <NotFound />

  const related = council.laws.filter((l) => l.id !== item.id).slice(0, 3)
  const body = item.body?.length ? item.body : [
    item.summary || item.title,
    'این سند از اسناد مرجع مرتبط با اداره شهر است و برای مطالعه و استفاده شهروندان در پورتال شهرداری منتشر شده است.',
  ]

  return (
    <>
      <PageHero
        title="جزئیات سند و قانون"
        text="مشخصات سند، مرجع تصویب و اسناد مرتبط"
        crumb={[
          { label: 'خانه', to: '/' },
          { label: 'شورای اسلامی شهر', to: '/council' },
          { label: 'بانک قوانین' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <article className="article-card">
              <div className="article-body article-body--detail">
                <span className="badge">{item.cat}</span>
                <h1>{item.title}</h1>
                <div className="card-meta article-meta">
                  <span><Icon name="doc" size={16} /> {item.ref}</span>
                </div>
                {item.summary && <p className="article-lead">{item.summary}</p>}
                {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

                <div className="document-row">
                  <span className="ic"><Icon name="doc" /></span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>نسخه نمایشی قالب · PDF</span>
                  </div>
                  <a href="#" className="dl-link" onClick={(e) => e.preventDefault()}>
                    <Icon name="download" size={16} /> دانلود سند
                  </a>
                </div>

                <div className="article-actions">
                  <Link to="/council" className="btn btn-ghost btn-sm">
                    <Icon name="arrowRight" /> بازگشت به شورای شهر
                  </Link>
                </div>
              </div>
            </article>

            <aside className="detail-sidebar">
              <div className="detail-panel">
                <h2>مشخصات سند</h2>
                <FactList
                  items={[
                    { label: 'عنوان', value: item.title },
                    { label: 'مرجع / تاریخ', value: item.ref },
                    { label: 'دسته', value: item.cat },
                  ]}
                />
              </div>
              <div className="detail-panel">
                <h2>اسناد مرتبط</h2>
                <div className="related-text-list">
                  {related.map((l) => (
                    <Link key={l.id} to={`/council/laws/${l.id}`} className="related-text-item">
                      <strong>{l.title}</strong>
                      <span>{l.ref} · {l.cat}</span>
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
