import styles from './MapPicker.module.css'

export type MapState = 'default' | 'updated' | 'relocated' | 'operable' | 'not-updated'

interface Props {
  state?: MapState
  address?: string
}

const stateConfig: Record<MapState, { label: string; badge?: string; badgeColor?: string }> = {
  default:     { label: '地图选址默认' },
  updated:     { label: '地图位置已更新', badge: '已更新', badgeColor: '#00a854' },
  relocated:   { label: '门店搬迁', badge: '已搬迁', badgeColor: '#fa6c00' },
  operable:    { label: '可操作选址' },
  'not-updated': { label: '位置未更新', badge: '未更新', badgeColor: '#f04330' },
}

export function MapPicker({ state = 'default', address = '北京市朝阳区知春路数码园4号' }: Props) {
  const config = stateConfig[state]

  return (
    <div className={styles.wrapper}>
      <div className={styles.mapArea}>
        {/* Map placeholder */}
        <div className={styles.mapBg}>
          <div className={styles.pin}>📍</div>
        </div>
        {config.badge && (
          <span
            className={styles.badge}
            style={{ background: config.badgeColor }}
          >
            {config.badge}
          </span>
        )}
        {state === 'operable' && (
          <button className={styles.locateBtn}>📍 重新定位</button>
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
