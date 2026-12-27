import Icon from '../components/Icons.jsx'
import { PageHero, Callout, faNum } from '../components/ui.jsx'
import { transparency } from '../data/demoData.js'

export default function Transparency() {
  const { budget, performance, requests } = transparency

  return (
    <>
      <PageHero
        title="حق شماست که بدانید شهر چگونه اداره می‌شود"
        text="گزارش‌های بودجه، عملکرد و درخواست‌های اطلاعات — منتشرشده برای عموم شهروندان."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'شفافیت' }]}
      />

      {/* شاخص‌های عملکرد */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>عملکرد سال جاری</h2>
          </div>
          <div className="grid grid-4">
            {performance.map((p, i) => (
              <div className="stat" key={i}>
                <div className="num">{p.value}</div>
                <div className="lbl">{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* بودجه */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>جدول بودجه سالانه شهرداری</h2>
          </div>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr><th>سال</th><th>درآمد مصوب</th><th>هزینه‌کرد</th><th>تعداد پروژه‌ها</th></tr>
              </thead>
              <tbody>
                {budget.map((b) => (
                  <tr key={b.year}>
                    <td><strong>{b.year}</strong></td>
                    <td>{b.income}</td>
                    <td>{b.expense}</td>
                    <td><span className="badge">{b.projects}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* درخواست اطلاعات */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ gap: 36, alignItems: 'start' }}>
            <div>
              <div className="section-head" style={{ marginBottom: 20 }}>
                <h2>درخواست دسترسی آزاد به اطلاعات</h2>
                <p>طبق قانون، هر شهروند حق دارد به اطلاعات عمومی شهرداری دسترسی داشته باشد. درخواست خود را ثبت کنید.</p>
              </div>
              <div className="table-wrap">
                <table className="data">
                  <thead><tr><th>کد</th><th>موضوع</th><th>وضعیت</th><th>تاریخ</th></tr></thead>
                  <tbody>
                    {requests.map((r) => (
                      <tr key={r.id}>
                        <td><strong>{faNum(r.id)}</strong></td>
                        <td>{r.title}</td>
                        <td>
                          <span className={'status ' + (r.status.includes('پاسخ') ? 'open' : 'closed')}>
                            {r.status}
                          </span>
                        </td>
                        <td className="muted">{r.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3">
                <Callout icon="info" title="این بخش در حال بررسی است">
                  سامانه درخواست اطلاعات در فازهای بعدی با اتصال به مرکز پاسخ‌گویی شهرداری تکمیل خواهد شد.
                </Callout>
              </div>
            </div>

            {/* فرم (نمایشی) */}
            <form className="form-card" onSubmit={(e) => e.preventDefault()}>
              <h3 style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.15rem' }}>
                <Icon name="doc" /> ثبت درخواست جدید
              </h3>
              <div className="field">
                <label htmlFor="rname">نام و نام خانوادگی</label>
                <input id="rname" type="text" placeholder="مثال: زهرا احمدی" />
              </div>
              <div className="field">
                <label htmlFor="rcontact">شماره تماس یا ایمیل</label>
                <input id="rcontact" type="text" placeholder="۰۹۱۲xxx یا email@site.ir" />
              </div>
              <div className="field">
                <label htmlFor="rsubject">موضوع درخواست</label>
                <input id="rsubject" type="text" placeholder="عنوان اطلاعات مورد نیاز" />
              </div>
              <div className="field">
                <label htmlFor="rdesc">جزئیات</label>
                <textarea id="rdesc" rows="4" placeholder="توضیح کوتاه درباره درخواست خود..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Icon name="send" /> ارسال درخواست
              </button>
              <p className="text-muted mt-2" style={{ fontSize: '.88rem', fontWeight: 600, textAlign: 'center' }}>
                این فرم نمایشی است و در نسخه نهایی به پنل شهروندی متصل می‌شود.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
