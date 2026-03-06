import { MapContainer, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './RowUnit.module.css'

export type RowUnitType = 'text' | 'map' | 'qualification' | 'multi-image' | 'id-card'

interface Props {
  type?: RowUnitType
  label?: string
  value?: string
}

const MAP_CENTER: [number, number] = [39.9612, 116.3553]

export function RowUnit({
  type = 'text',
  label = '行单元名',
  value = '内容内容内容内容内容内容内容内容内容内容内容内容内容内容',
}: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.row}>
        <div className={styles.labelArea}>
          <span className={styles.label}>{label}</span>
        </div>
        <div className={styles.content}>
          {type === 'text' && (
            <span className={styles.value}>{value}</span>
          )}
          {type === 'map' && (
            <div className={styles.mapThumb}>
              <MapContainer
                center={MAP_CENTER} zoom={14}
                style={{ width: '100%', height: '100%' }}
                zoomControl={false} dragging={false} scrollWheelZoom={false}
                doubleClickZoom={false} touchZoom={false} attributionControl={false}
              >
                <TileLayer
                  url="https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}"
                  subdomains={['1', '2', '3', '4']} maxZoom={18}
                />
              </MapContainer>
            </div>
          )}
          {type === 'qualification' && (
            <img src="/pictureupload/营业执照.png" className={styles.docThumb} alt="营业执照" />
          )}
          {type === 'id-card' && (
            <div className={styles.idRow}>
              <img src="/pictureupload/身份证证正面.png" className={styles.idThumb} alt="身份证正面" />
              <img src="/pictureupload/身份证背面.png" className={styles.idThumb} alt="身份证背面" />
            </div>
          )}
          {type === 'multi-image' && (
            <div className={styles.imageGrid}>
              {[0, 1, 2].map((i) => (
                <img key={i} src="/pictureupload/门脸照片素材.png" className={styles.imgThumb} alt="" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
