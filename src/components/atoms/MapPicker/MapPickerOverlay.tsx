import { useState, useRef, useCallback } from 'react'
import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './MapPickerOverlay.module.css'

const CITIES = ['上海市', '北京市', '广州市', '深圳市', '杭州市', '成都市']

interface Poi {
  id: string
  name: string
  distance: string
  address: string
  lat: number
  lng: number
}

const MOCK_POIS: Poi[] = [
  { id: '1', name: '漕河泾万象城',       distance: '<100m', address: '徐汇区田林路139号',  lat: 31.18530, lng: 121.42810 },
  { id: '2', name: '漕河泾中心B栋',      distance: '<100m', address: '徐汇区田林路139号',  lat: 31.18560, lng: 121.42830 },
  { id: '3', name: '现代服务业集居区',   distance: '<100m', address: '徐汇区田林路139号',  lat: 31.18490, lng: 121.42760 },
  { id: '4', name: '漕河泾开发区管委会', distance: '150m',  address: '徐汇区宜山路900号', lat: 31.18600, lng: 121.42900 },
  { id: '5', name: '徐汇漕河泾科技绿洲', distance: '200m', address: '徐汇区田林路200号',  lat: 31.18450, lng: 121.42700 },
  { id: '6', name: '晶华商务广场',       distance: '300m',  address: '徐汇区虹漕路461号', lat: 31.18400, lng: 121.42650 },
]

const INIT_CENTER: [number, number] = [31.1853, 121.4281]

function nearestPoi(lat: number, lng: number): Poi {
  return MOCK_POIS.reduce((best, poi) => {
    const d = Math.hypot(poi.lat - lat, poi.lng - lng)
    const bd = Math.hypot(best.lat - lat, best.lng - lng)
    return d < bd ? poi : best
  }, MOCK_POIS[0])
}

function MapMoveTracker({ onMoveEnd }: { onMoveEnd: (lat: number, lng: number) => void }) {
  useMapEvents({
    moveend(e) {
      const c = e.target.getCenter()
      onMoveEnd(c.lat, c.lng)
    },
  })
  return null
}

interface Props {
  onClose: () => void
  onConfirm: (address: string) => void
  inline?: boolean
}

export function MapPickerOverlay({ onClose, onConfirm, inline = false }: Props) {
  const [city, setCity] = useState('上海市')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState('1')
  const [currentPoi, setCurrentPoi] = useState<Poi>(MOCK_POIS[0])
  const mapRef = useRef<L.Map | null>(null)

  const handleMoveEnd = useCallback((lat: number, lng: number) => {
    const nearest = nearestPoi(lat, lng)
    setCurrentPoi(nearest)
    setSelectedId(nearest.id)
  }, [])

  const handlePoiClick = (poi: Poi) => {
    setSelectedId(poi.id)
    setCurrentPoi(poi)
    mapRef.current?.panTo([poi.lat, poi.lng])
  }

  const handleConfirm = () => {
    onConfirm(`${city}${currentPoi.address}`)
    onClose()
  }

  const filteredPois = MOCK_POIS.filter(p =>
    !search || p.name.includes(search) || p.address.includes(search)
  )

  const inner = (
    <div className={inline ? styles.inlineContent : styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <button className={styles.cancelBtn} onClick={onClose}>取消</button>
        </div>

        {/* Map */}
        <div className={styles.mapSection}>
          <MapContainer
            center={INIT_CENTER}
            zoom={16}
            style={{ width: '100%', height: '100%' }}
            zoomControl={false}
            scrollWheelZoom={false}
            attributionControl={false}
            ref={mapRef}
          >
            <TileLayer
              url="https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}"
              subdomains={['1', '2', '3', '4']}
              maxZoom={18}
            />
            <MapMoveTracker onMoveEnd={handleMoveEnd} />
          </MapContainer>

          {/* Fixed center pin + bubble */}
          <div className={styles.pinWrapper} style={{ pointerEvents: 'none' }}>
            <div className={styles.locationBubble}>
              <span className={styles.bubbleLabel}>位置更新为</span>
              <span className={styles.bubbleName}>{currentPoi.name}</span>
            </div>
            <div className={styles.pin}>
              <div className={styles.pinDot} />
              <div className={styles.pinStem} />
            </div>
          </div>

          {/* Re-center */}
          <button
            className={styles.recenterBtn}
            onClick={() => mapRef.current?.panTo(INIT_CENTER)}
          >⊕</button>
        </div>

        {/* Bottom sheet */}
        <div className={styles.bottomSheet}>
          {/* Search row */}
          <div className={styles.searchRow}>
            <div className={styles.citySelect}>
              <select
                value={city}
                onChange={e => setCity(e.target.value)}
                className={styles.cityDropdown}
              >
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select>
              <span className={styles.chevron}>▾</span>
            </div>
            <div className={styles.dividerV} />
            <input
              className={styles.searchInput}
              placeholder="距离较远？搜索快速定位"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className={styles.sectionLabel}>当前位置</div>

          <div className={styles.poiList}>
            {filteredPois.map(poi => (
              <div
                key={poi.id}
                className={`${styles.poiItem} ${selectedId === poi.id ? styles.selected : ''}`}
                onClick={() => handlePoiClick(poi)}
              >
                <div className={styles.poiName}>{poi.name}</div>
                <div className={styles.poiDetail}>{poi.distance} | {city}{poi.address}</div>
              </div>
            ))}
          </div>

          <button className={styles.confirmBtn} onClick={handleConfirm}>确认信息</button>
        </div>
    </div>
  )

  if (inline) return inner
  return <div className={styles.overlay}>{inner}</div>
}
