import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, NewsCard, FactList, faNum } from '../components/ui.jsx'
import { news } from '../data/demoData.js'
import NotFound from './NotFound.jsx'

export default function NewsDetail() {
  const { id } = useParams()
  const [copied, setCopied] = useState(false)
  const item = news.find((n) => String(n.id) === String(id))

  useEffect(() => {
    if (item) document.title = `${item.title} | شهرداری مهریز`
    return () => { document.title = 'شهرداری مهریز | پورتال رسمی' }
  }, [item])

  if (!item) return <NotFound />

  const related = [
    ...news.filter((n) => n.id !== item.id && n.cat === item.cat),
    ...news.filter((n) => n.id !== item.id && n.cat !== item.cat),
  ].slice(0, 3)

  const body = item.body?.length ? item.body : [
    item.excerpt,
    'این خبر از سوی روابط عمومی شهرداری مهریز منتشر شده است و اطلاعات تکمیلی آن در پورتال رسمی شهرداری در دسترس شهروندان قرار می‌گیرد.',
    'شهروندان می‌توانند پرسش‌ها و درخواست‌های مرتبط با این موضوع را از طریق سامانه ۱۳۷ ثبت و پیگیری کنند.',
  ]

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <PageHero
        title="جزئیات خبر"
        text="متن کامل خبر، اطلاعات انتشار و خبرهای مرتبط"
        crumb={[
          { label: 'خانه', to: '/' },
          { label: 'اخبار و اطلاع‌رسانی', to: '/news' },
          { label: item.cat },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <article className="article-card">
              <div className="article-media">
                <span className="badge">{item.cat}</span>
                <img src={item.img} alt={item.title} />
              </div>
              <div className="article-body">
                <h1>{item.title}</h1>
                <div className="card-meta article-meta">
                  <span><Icon name="calendar" size={16} /> {item.date}</span>
                  <span><Icon name="eye" size={16} /> {item.views} بازدید</span>
                  <span><Icon name="user" size={16} /> {item.author || 'روابط عمومی شهرداری'}</span>
                </div>
                <p className="article-lead">{item.excerpt}</p>
                {body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                {item.tags?.length > 0 && (
                  <div className="tag-list" aria-label="برچسب‌های خبر">
                    {item.tags.map((tag) => <span className="badge" key={tag}>{tag}</span>)}
                  </div>
                )}
                <div className="article-actions">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={copyLink}>
                    <Icon name={copied ? 'check' : 'link'} /> {copied ? 'لینک کپی شد' : 'کپی لینک خبر'}
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
                    <Icon name="doc" /> چاپ خبر
                  </button>
                  <Link to="/news" className="btn btn-primary btn-sm">
                    <Icon name="arrowRight" /> بازگشت به اخبار
                  </Link>
                </div>
              </div>
            </article>

            <aside className="detail-sidebar">
              <div className="detail-panel">
                <h2>اطلاعات خبر</h2>
                <FactList
                  items={[
                    { label: 'دسته', value: item.cat },
                    { label: 'تاریخ انتشار', value: item.date },
                    { label: 'بازدید', value: `${item.views} بازدید` },
                    { label: 'نویسنده', value: item.author || 'روابط عمومی شهرداری مهریز' },
                    { label: 'منبع', value: item.source || 'شهرداری مهریز' },
                  ]}
                />
              </div>

              <div className="detail-panel">
                <h2>خبرهای مرتبط</h2>
                <div className="related-list">
                  {related.map((n) => (
                    <Link key={n.id} to={`/news/${n.id}`} className="related-item">
                      <img src={n.img} alt="" loading="lazy" />
                      <span>
                        <strong>{n.title}</strong>
                        <small>{n.cat} · {n.date} · {faNum(n.views)} بازدید</small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-4">
              <div className="section-head">
                <h2>بیشتر بخوانید</h2>
              </div>
              <div className="grid grid-3">
                {related.map((n) => <NewsCard key={n.id} item={n} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
