import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, PersonCard, FactList } from '../components/ui.jsx'
import { officials, council } from '../data/demoData.js'
import NotFound from './NotFound.jsx'

const people = [
  { ...officials.mayor, group: 'شهردار', sourceLabel: 'معرفی و ساختار', sourceTo: '/about' },
  ...officials.deputies.map((p) => ({ ...p, group: 'معاونان و مدیران', sourceLabel: 'معرفی و ساختار', sourceTo: '/about' })),
  ...officials.formerMayors.map((p) => ({ ...p, group: 'شهرداران پیشین', sourceLabel: 'معرفی و ساختار', sourceTo: '/about' })),
  ...council.members.map((p) => ({ ...p, group: 'اعضای شورا', sourceLabel: 'شورای اسلامی شهر', sourceTo: '/council' })),
]

export default function PersonDetail() {
  const { id } = useParams()
  const location = useLocation()
  const person = people.find((p) => p.id === id)

  useEffect(() => {
    if (person) document.title = `${person.name} | شهرداری مهریز`
    return () => { document.title = 'شهرداری مهریز | پورتال رسمی' }
  }, [person])

  if (!person) return <NotFound />

  const fromCouncil = location.pathname.startsWith('/council')
  const sourceLabel = fromCouncil ? 'شورای اسلامی شهر' : 'معرفی و ساختار'
  const sourceTo = fromCouncil ? '/council' : '/about'
  const related = people.filter((p) => p.id !== person.id && p.group === person.group).slice(0, 4)
  const bio = person.bio || `${person.name}، ${person.role} در شهرداری مهریز است و در چارچوب وظایف سازمانی خود، پیگیری امور مرتبط با ${person.org || 'مدیریت شهری'} را بر عهده دارد.`
  const responsibilities = person.responsibilities?.length ? person.responsibilities : [
    'پیگیری وظایف سازمانی در حوزه مسئولیت',
    'پاسخ‌گویی به شهروندان و ارباب‌رجوع',
    'هماهنگی با واحدهای مرتبط شهرداری و شورا',
  ]

  return (
    <>
      <PageHero
        title="پروفایل مسئولین"
        text="مشخصات، شرح مسئولیت‌ها و سوابق مدیریتی"
        crumb={[
          { label: 'خانه', to: '/' },
          { label: sourceLabel, to: sourceTo },
          { label: person.name },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <article className="article-card">
              <div className="article-body article-body--detail">
                <span className="badge">{person.group}</span>
                <h1>{person.name}</h1>
                <div className="card-meta article-meta">
                  <span><Icon name="user" size={16} /> {person.role}</span>
                  {person.org && <span><Icon name="building" size={16} /> {person.org}</span>}
                  {person.period && <span><Icon name="calendar" size={16} /> {person.period}</span>}
                </div>
                <p className="article-lead">{bio}</p>
                <p>
                  اطلاعات این پروفایل در قالب نمایشی پورتال شهرداری تنظیم شده است تا ساختار صفحه پروفایل مسئولین،
                  شامل معرفی، مسئولیت‌ها و افراد مرتبط به‌صورت کامل در قالب نهایی قابل مشاهده باشد.
                </p>
                <h2>مسئولیت‌ها و حوزه فعالیت</h2>
                <ul className="check-list">
                  {responsibilities.map((item) => (
                    <li key={item}><Icon name="check" size={18} /> <span>{item}</span></li>
                  ))}
                </ul>
                <div className="article-actions">
                  <Link to={sourceTo} className="btn btn-ghost btn-sm">
                    <Icon name="arrowRight" /> بازگشت به {sourceLabel}
                  </Link>
                  <Link to="/citizen-login?next=%2Fcitizen%2Frequests%2Fnew" className="btn btn-primary btn-sm">
                    ثبت درخواست در ۱۳۷ <Icon name="arrowLeft" />
                  </Link>
                </div>
              </div>
            </article>

            <aside className="detail-sidebar">
              <PersonCard person={person} />
              <div className="detail-panel">
                <h2>اطلاعات تکمیلی</h2>
                <FactList
                  items={[
                    { label: 'سمت', value: person.role },
                    { label: 'سازمان / نهاد', value: person.org || 'شهرداری مهریز' },
                    { label: 'گروه', value: person.group },
                    ...(person.period ? [{ label: 'دوره مسئولیت', value: person.period }] : []),
                  ]}
                />
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-4">
              <div className="section-head">
                <h2>افراد مرتبط</h2>
              </div>
              <div className="grid grid-4">
                {related.map((p) => (
                  <PersonCard
                    key={p.id}
                    person={p}
                    to={p.sourceTo === '/council' ? `/council/members/${p.id}` : `/about/people/${p.id}`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
