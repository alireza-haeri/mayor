import { Link } from 'react-router-dom'
import Icon from '../components/Icons.jsx'
import { PageHero, PersonCard, InfoCard, faNum } from '../components/ui.jsx'
import { officials } from '../data/demoData.js'

export default function About() {
  const { mayor, formerMayors, deputies, units } = officials

  return (
    <>
      <PageHero
        title="شهرداری مهریز را بشناسید"
        text="ساختار مدیریتی، مسئولین و واحدهای شهرداری مهریز در یک نگاه."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'معرفی و ساختار' }]}
      />

      {/* شهردار */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center', gap: 36 }}>
            <div className="person" style={{ maxWidth: 360 }}>
              <div className="person-photo" style={{ aspectRatio: '4/5' }}><Icon name="user" /></div>
              <div className="person-body">
                <strong>{mayor.name}</strong>
                <div className="role">{mayor.role}</div>
                <div className="org">{mayor.org}</div>
              </div>
            </div>
            <div>
              <h2 style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: 12 }}>{mayor.name}</h2>
              <p className="lead text-muted">{mayor.bio}</p>
              <div className="grid grid-2 mt-3" style={{ gap: 14 }}>
                <InfoCard icon="building" title="واحدهای زیرمجموعه" text={`${faNum(units.length)} واحد تخصصی`} />
                <InfoCard icon="users" title="معاونت‌ها" text={`${faNum(deputies.length)} معاونت`} />
              </div>
              <Link to={`/about/people/${mayor.id}`} className="btn btn-primary btn-sm mt-3">
                مشاهده پروفایل شهردار <Icon name="arrowLeft" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* معاونت‌ها */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>معاونان و مدیران کلیدی</h2>
          </div>
          <div className="grid grid-4">
            {deputies.map((d) => <PersonCard key={d.id} person={d} to={`/about/people/${d.id}`} />)}
          </div>
        </div>
      </section>

      {/* شهرداران سابق */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>شهرداران پیشین مهریز</h2>
          </div>
          <div className="grid grid-3">
            {formerMayors.map((m) => (
              <Link to={`/about/people/${m.id}`} className="card" key={m.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18 }}>
                <span className="ic" style={{ flex: 'none', width: 48, height: 48, borderRadius: 6, background: 'var(--primary-50)', color: 'var(--primary-700)', display: 'grid', placeItems: 'center' }}>
                  <Icon name="user" />
                </span>
                <div>
                  <strong style={{ display: 'block' }}>{m.name}</strong>
                  <span className="text-muted" style={{ fontSize: '.92rem', fontWeight: 600 }}>{m.period}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* واحدها */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>واحدهای تخصصی شهرداری</h2>
          </div>
          <div className="grid grid-3">
            {units.map((u, i) => (
              <div className="card" key={i} style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span className="ic" style={{ width: 42, height: 42, borderRadius: 6, background: 'var(--primary-50)', color: 'var(--primary-700)', display: 'grid', placeItems: 'center' }}>
                    <Icon name="building" />
                  </span>
                  <strong style={{ fontSize: '1.02rem' }}>{u.name}</strong>
                </div>
                <p className="text-muted" style={{ fontSize: '.95rem', fontWeight: 600 }}>{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* چارت سازمانی ساده */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h2>زنجیره مدیریت شهری</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div className="badge" style={{ fontSize: '1rem', padding: '10px 22px' }}>
              <Icon name="user" size={16} /> {mayor.name} — شهردار
            </div>
            <Icon name="arrowLeft" style={{ transform: 'rotate(90deg)', color: 'var(--primary-400)' }} />
            <div className="grid grid-4" style={{ width: '100%', maxWidth: 900 }}>
              {deputies.map((d, i) => (
                <div key={i} className="info-card" style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: '#fff' }}>
                  <span className="ic"><Icon name="layers" /></span>
                  <strong>{d.role}</strong>
                  <span>{d.org}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center mt-3">
            <Link to="/council" className="link-more">مشاهده ارتباط با شورای شهر <Icon name="arrowLeft" /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
