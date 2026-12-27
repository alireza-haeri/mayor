import { useState } from 'react'
import Icon from './Icons.jsx'
import { faNum } from './ui.jsx'
import { streetMapStreets } from '../data/demoData.js'

const pointColors = {
  'مراکز شهرداری': '#0f766e',
  'مراکز خدماتی': '#d97706',
  'مراکز فرهنگی': '#115e59',
  'فضای سبز': '#059669',
  'تابلوهای تبلیغاتی': '#b45309',
  'قطعات شهری': '#115e59',
  'بازار روز و شب': '#b45309',
}

// نقشه شماتیک تعاملی شهر — کاملاً سمت کاربر، بدون نیاز به سرویس نقشه یا بک‌اند
export default function CityMap({
  streets = streetMapStreets,
  points = [],
  selectedStreet,
  onSelectStreet,
  selectedPointId,
  onSelectPoint,
  showGreen = true,
  showSelectList = true,
}) {
  const [zoom, setZoom] = useState(1)
  const zoomIn = () => setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)))
  const zoomOut = () => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))
  const resetZoom = () => setZoom(1)
  const transform = `translate(${400 - 400 * zoom} ${240 - 240 * zoom}) scale(${zoom})`

  const handleStreetKey = (e, name) => {
    if ((e.key === 'Enter' || e.key === ' ') && onSelectStreet) {
      e.preventDefault()
      onSelectStreet(name)
    }
  }

  const handlePointKey = (e, point) => {
    if ((e.key === 'Enter' || e.key === ' ') && onSelectPoint) {
      e.preventDefault()
      onSelectPoint(point)
    }
  }

  return (
    <div className="city-map">
      <div className="map-toolbar">
        <div className="map-legend" aria-label="راهنمای نقشه">
          <span className="legend-item"><i className="swatch swatch--road" /> معبر اصلی</span>
          <span className="legend-item"><i className="swatch swatch--square" /> میدان</span>
          {showGreen && <span className="legend-item"><i className="swatch swatch--park" /> فضای سبز</span>}
          {points.length > 0 && <span className="legend-item"><i className="swatch swatch--point" /> نقطه خدماتی / تابلو</span>}
        </div>
        <div className="map-controls" role="group" aria-label="بزرگ‌نمایی نقشه">
          <button type="button" className="map-zoom-btn" onClick={zoomOut} disabled={zoom <= 1} aria-label="کوچک‌نمایی نقشه">−</button>
          <span className="map-zoom-value">{faNum(Math.round(zoom * 100))}٪</span>
          <button type="button" className="map-zoom-btn" onClick={zoomIn} disabled={zoom >= 2} aria-label="بزرگ‌نمایی نقشه">+</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetZoom}>بازنشانی نما</button>
        </div>
      </div>

      <div className="map-canvas">
        <svg viewBox="0 0 800 480" role="img" aria-label="نقشه شماتیک شهر مهریز" style={{ width: '100%', height: 'auto' }}>
          <rect className="map-base" x="8" y="8" width="784" height="464" rx="10" />
          <g transform={transform}>
            {/* بلوک‌های شهری */}
            <rect className="map-block" x="205" y="105" width="170" height="115" rx="8" />
            <rect className="map-block" x="455" y="105" width="165" height="115" rx="8" />
            <rect className="map-block" x="205" y="260" width="165" height="115" rx="8" />
            <rect className="map-block" x="455" y="260" width="165" height="115" rx="8" />
            {showGreen && (
              <>
                <rect className="map-park" x="220" y="110" width="160" height="100" rx="8" />
                <rect className="map-park" x="470" y="270" width="130" height="90" rx="8" />
                <rect className="map-water" x="470" y="110" width="130" height="100" rx="8" />
              </>
            )}

            {/* میدان‌ها */}
            {streets.filter((s) => s.kind === 'square').map((s) => (
              <g
                key={s.name}
                className={'map-street' + (selectedStreet === s.name ? ' selected' : '')}
                role={onSelectStreet ? 'button' : undefined}
                tabIndex={onSelectStreet ? 0 : undefined}
                aria-label={s.name}
                aria-pressed={onSelectStreet ? selectedStreet === s.name : undefined}
                onClick={() => onSelectStreet?.(s.name)}
                onKeyDown={(e) => handleStreetKey(e, s.name)}
              >
                <rect className="map-square" x={s.x - 22} y={s.y - 22} width="44" height="44" rx="6" />
                <text className="map-label map-label--small" x={s.lx} y={s.ly} textAnchor="middle">{s.name}</text>
              </g>
            ))}

            {/* معابر */}
            {streets.filter((s) => s.kind !== 'square').map((s) => (
              <g
                key={s.name}
                className={'map-street' + (selectedStreet === s.name ? ' selected' : '')}
                role={onSelectStreet ? 'button' : undefined}
                tabIndex={onSelectStreet ? 0 : undefined}
                aria-label={s.name}
                aria-pressed={onSelectStreet ? selectedStreet === s.name : undefined}
                onClick={() => onSelectStreet?.(s.name)}
                onKeyDown={(e) => handleStreetKey(e, s.name)}
              >
                <line className="road-hit" x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />
                <line className="road" x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />
                <text
                  className="map-label"
                  x={s.lx}
                  y={s.ly}
                  textAnchor="middle"
                  transform={s.rotate ? `rotate(${s.rotate} ${s.lx} ${s.ly})` : undefined}
                >
                  {s.name}
                </text>
              </g>
            ))}

            {/* نقاط خدماتی و تابلوها */}
            {points.map((point) => {
              const selected = selectedPointId === point.id
              const color = pointColors[point.category] || '#0f766e'
              return (
                <g
                  key={point.id}
                  className={'map-point' + (selected ? ' selected' : '')}
                  role={onSelectPoint ? 'button' : undefined}
                  tabIndex={onSelectPoint ? 0 : undefined}
                  aria-label={point.name}
                  aria-pressed={onSelectPoint ? selected : undefined}
                  onClick={() => onSelectPoint?.(point)}
                  onKeyDown={(e) => handlePointKey(e, point)}
                >
                  <circle className="point-ring" cx={point.x} cy={point.y} r={selected ? 22 : 15} fill={color} opacity={selected ? 0.18 : 0.1} />
                  <circle className="point-dot" cx={point.x} cy={point.y} r="10" fill={color} stroke="#fff" strokeWidth="3" />
                  <circle cx={point.x} cy={point.y} r="3.5" fill="#fff" />
                  {selected && (
                    <text className="map-label map-point-label" x={point.x} y={point.y - 28} textAnchor="middle">{point.name}</text>
                  )}
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      {showSelectList && (
        <>
          {onSelectStreet && streets.length > 0 && (
            <div className="map-select-list" aria-label="انتخاب معبر">
              {streets.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  className={'map-select-btn' + (selectedStreet === s.name ? ' active' : '')}
                  onClick={() => onSelectStreet(s.name)}
                  aria-pressed={selectedStreet === s.name}
                >
                  <Icon name="pin" size={15} /> {s.name}
                </button>
              ))}
            </div>
          )}
          {onSelectPoint && points.length > 0 && (
            <div className="map-select-list" aria-label="انتخاب نقطه روی نقشه">
              {points.map((point) => (
                <button
                  key={point.id}
                  type="button"
                  className={'map-select-btn' + (selectedPointId === point.id ? ' active' : '')}
                  onClick={() => onSelectPoint(point)}
                  aria-pressed={selectedPointId === point.id}
                >
                  <Icon name="pin" size={15} /> {point.name}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
