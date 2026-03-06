import { useState, useRef } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './MapPicker.module.css'
import { MapPickerOverlay } from './MapPickerOverlay'

export type MapState = 'default' | 'updated' | 'relocated' | 'operable' | 'not-updated'

interface Props {
  state?: MapState
  address?: string
}

const DEFAULT_CENTER: [number, number] = [39.9612, 116.3553]

const pinIcon = L.divIcon({
  html: `<div style="font-size:28px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.4))">📍</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  className: '',
})

const stateConfig: Record<MapState, { label: string; badge?: string; badgeColor?: string }> = {
  default:       { label: '地图选址默认' },
  updated:       { label: '地图位置已更新', badge: '已更新', badgeColor: '#00a854' },
  relocated:     { label: '门店搬迁', badge: '已搬迁', badgeColor: '#fa6c00' },
  operable:      { label: '可操作选址' },
  'not-updated': { label: '位置未更新', badge: '未更新', badgeColor: '#f04330' },
}

function ClickHandler({ onMove }: { onMove: (pos: [number, number]) => void }) {
  useMapEvents({
    click(e) { onMove([e.latlng.lat, e.latlng.lng]) },
  })
  return null
}

export function MapPicker({ state = 'default', address: initialAddress = '北京市朝阳区知春路数码园4号' }: Props) {
  const config = stateConfig[state]
  const [markerPos, setMarkerPos] = useState<[number, number]>(DEFAULT_CENTER)
  const [address, setAddress] = useState(initialAddress)
  const [overlayOpen, setOverlayOpen] = useState(false)
  const mapRef = useRef<L.Map | null>(null)
  const isOperable = state === 'operable'

  const relocate = (e: React.MouseEvent) => {
    e.stopPropagation()
    setMarkerPos(DEFAULT_CENTER)
    mapRef.current?.panTo(DEFAULT_CENTER)
  }

  if (overlayOpen) {
    return (
      <MapPickerOverlay
        inline
        onClose={() => setOverlayOpen(false)}
        onConfirm={(addr) => { setAddress(addr); setOverlayOpen(false) }}
      />
    )
  }

  return (
    <div className={styles.wrapper} onClick={() => setOverlayOpen(true)} style={{ cursor: 'pointer' }}>
      <div className={styles.mapArea}>
        <MapContainer
          center={DEFAULT_CENTER}
          zoom={15}
          style={{ width: '100%', height: '100%' }}
          zoomControl={false}
          dragging={false}
          scrollWheelZoom={false}
          doubleClickZoom={false}
          touchZoom={false}
          ref={mapRef}
          attributionControl={false}
        >
          <TileLayer
            url="https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}"
            subdomains={['1', '2', '3', '4']}
            maxZoom={18}
          />
          {isOperable && <ClickHandler onMove={setMarkerPos} />}
          <Marker position={markerPos} icon={pinIcon} />
        </MapContainer>

        {config.badge && (
          <span className={styles.badge} style={{ background: config.badgeColor }}>
            {config.badge}
          </span>
        )}
        {isOperable && (
          <button className={styles.locateBtn} onClick={relocate}>📍 重新定位</button>
        )}
      </div>
      <div className={styles.footer}>
        <span className={styles.address}>{address}</span>
        {state !== 'default' && (
          <span className={styles.stateLabel}>{config.label}</span>
        )}
      </div>
    </div>
  )
}
