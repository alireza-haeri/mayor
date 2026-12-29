import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, PersonCard, Tabs } from '../components/ui.jsx'
import { council } from '../data/demoData.js'

export default function Council() {
  const [tab, setTab] = useState('decisions')
  const tabs = [
    { key: 'decisions', label: 'مصوبات', count: council.decisions.length },
    { key: 'calendar', label: 'تقویم جلسات', count: council.calendar.length },
    { key: 'laws', label: 'بانک قوانین', count: council.laws.length },
  ]

  return (
    <>
      <PageHero
        title="پارلمان محلی مهریز"
        text="مصوبات، جلسات و قوانین حاکم بر اداره شهر — در دسترس و شفاف برای همه شهروندان."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'شورای اسلامی شهر' }]}
      />

      {/* اعضا */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>اعضای دوره ششم شورای شهر مهریز</h2>
          </div>
          <div className="grid grid-4">
            {council.members.map((m) => <PersonCard key={m.id} person={m} to={`/council/members/${m.id}`} />)}
          </div>
        </div>
      </section>

      {/* بخش‌های تب‌دار */}
      <section className="section section--alt">
        <div className="container">
          <Tabs tabs={tabs} active={tab} onChange={setTab} />

          {tab === 'decisions' && (
            <div className="table-wrap fade-up">
              <table className="data">
                <thead>
                  <tr><th>شماره مصوبه</th><th>عنوان</th><th>موضوع</th><th>تاریخ</th></tr>
                </thead>
                <tbody>
                  {council.decisions.map((d) => (
                    <tr key={d.code}>
                      <td><strong>{d.code}</strong></td>
                      <td>
                        <Link to={`/council/decisions/${d.id}`} className="ann-title">
                          {d.title}
                        </Link>
                      </td>
                      <td><span className="badge">{d.cat}</span></td>
                      <td className="muted">{d.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'calendar' && (
            <div className="grid grid-3 fade-up">
              {council.calendar.map((c, i) => (
                <div className="card" key={i} style={{ padding: 22 }}>
                  <span className="badge">{c.date}</span>
                  <h3 style={{ margin: '12px 0 6px', fontSize: '1.12rem' }}>{c.title}</h3>
                  <p className="text-muted" style={{ fontSize: '.95rem', fontWeight: 600 }}>
                    <Icon name="clock" size={15} /> ساعت {c.time} · {c.place}
                  </p>
                </div>
              ))}
              <div className="card" style={{ padding: 22, background: 'var(--primary-50)', borderStyle: 'dashed' }}>
                <h3 style={{ fontSize: '1.08rem' }}>جلسات علنی</h3>
                <p className="text-muted" style={{ marginTop: 8, fontSize: '.95rem', fontWeight: 600 }}>
                  جلسات علنی شورا با حضور شهروندان برگزار می‌شود. برای هماهنگی از طریق سامانه ۱۳۷ اقدام کنید.
                </p>
              </div>
            </div>
          )}

          {tab === 'laws' && (
            <div className="grid grid-2 fade-up" style={{ gap: 16 }}>
              {council.laws.map((l) => (
                <Link to={`/council/laws/${l.id}`} className="card" key={l.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18 }}>
                  <span className="ic" style={{ flex: 'none', width: 48, height: 48, borderRadius: 6, background: 'var(--primary-50)', color: 'var(--primary-700)', display: 'grid', placeItems: 'center' }}>
                    <Icon name="doc" />
                  </span>
                  <div style={{ flex: 1 }}>
                    <strong style={{ display: 'block' }}>{l.title}</strong>
                    <span className="text-muted" style={{ fontSize: '.9rem', fontWeight: 600 }}>{l.ref}</span>
                  </div>
                  <span className="badge">{l.cat}</span>
                  <Icon name="arrowLeft" size={19} style={{ color: 'var(--primary-600)', flex: 'none' }} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
