import { useState } from 'react'
import { PageHero, NewsCard, Tabs, GalleryGrid } from '../components/ui.jsx'
import { news, gallery } from '../data/demoData.js'

const categories = [
  { key: 'all', label: 'همه', count: news.length },
  { key: 'خبر', label: 'خبر', count: news.filter((n) => n.cat === 'خبر').length },
  { key: 'گزارش', label: 'گزارش', count: news.filter((n) => n.cat === 'گزارش').length },
  { key: 'گفتگو', label: 'گفتگو', count: news.filter((n) => n.cat === 'گفتگو').length },
  { key: 'یادداشت', label: 'یادداشت', count: news.filter((n) => n.cat === 'یادداشت').length },
]

export default function News() {
  const [cat, setCat] = useState('all')
  const filtered = cat === 'all' ? news : news.filter((n) => n.cat === cat)

  return (
    <>
      <PageHero
        title="اخبار، اطلاعیه‌ها و گالری شهر"
        text="تازه‌ترین رویدادها، گزارش‌ها و تصاویر مهریز را در یکجا دنبال کنید."
        crumb={[{ label: 'خانه', to: '/' }, { label: 'اخبار و اطلاع‌رسانی' }]}
      />

      <section className="section">
        <div className="container">
          <Tabs tabs={categories} active={cat} onChange={setCat} />
          <div className="grid grid-3 fade-up" key={cat}>
            {filtered.map((n) => <NewsCard key={n.id} item={n} />)}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <h2>مهریز در قاب تصویر</h2>
          </div>
          <GalleryGrid items={gallery} featuredFirst />
        </div>
      </section>
    </>
  )
}
