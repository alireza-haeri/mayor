import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icons.jsx'
import { heroSlides } from '../data/demoData.js'

export default function HeroSlider() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef(null)
  const count = heroSlides.length

  const go = useCallback((i) => setActive((i + count) % count), [count])

  useEffect(() => {
    if (paused) return
    timer.current = setInterval(() => setActive((a) => (a + 1) % count), 6000)
    return () => clearInterval(timer.current)
  }, [paused, count, active])

  return (
    <section
      className="hero"
      aria-roledescription="اسلایدشو"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slides">
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={'hero-slide' + (i === active ? ' active' : '')}
            style={{ backgroundImage: `url(${s.img})` }}
            aria-hidden={i !== active}
          >
            <div className="hero-content">
              <div className="container">
                <span className="hero-tag"><Icon name="star" size={16} /> {s.tag}</span>
                <h1 className="fade-up">{s.title}</h1>
                <p>{s.text}</p>
                <div className="hero-actions">
                  {s.cta.map((c, k) => (
                    <Link key={k} to={c.to} className={'btn btn-' + c.type}>
                      {c.label} <Icon name="arrowLeft" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        <button className="hero-arrow hero-prev" aria-label="اسلاید قبلی" onClick={() => go(active - 1)}>
          <Icon name="arrowRight" />
        </button>
        <button className="hero-arrow hero-next" aria-label="اسلاید بعدی" onClick={() => go(active + 1)}>
          <Icon name="arrowLeft" />
        </button>

        <div className="hero-dots" role="tablist" aria-label="انتخاب اسلاید">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              aria-label={`اسلاید ${i + 1}`}
              className={i === active ? 'active' : ''}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
