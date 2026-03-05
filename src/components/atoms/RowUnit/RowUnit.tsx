import styles from './RowUnit.module.css'

export type RowUnitType = 'text' | 'map' | 'qualification' | 'multi-image' | 'id-card'

interface Props {
  type?: RowUnitType
  label?: string
  value?: string
  tooltip?: boolean
  hasIssue?: boolean
}

export function RowUnit({
  type = 'text',
  label = '行单元名',
  value = '内容内容内容内容内容内容',
  hasIssue = false,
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
            <div className={styles.mapThumb} />
          )}
          {type === 'qualification' && (
            <div className={styles.docThumb} />
          )}
          {type === 'id-card' && (
            <div className={styles.idThumb} />
          )}
          {type === 'multi-image' && (
            <div className={styles.imageGrid}>
              {[0, 1, 2].map((i) => (
                <div key={i} className={styles.imgThumb} />
              ))}
            </div>
          )}
        </div>
        <span className={styles.arrow}>›</span>
      </div>
      {hasIssue && (
        <div className={styles.issueBar}>
          <span className={styles.issueIcon}>ⓘ</span>
          <span className={styles.issueText}>当前信息问题说明</span>
        </div>
      )}
    </div>
  )
}
