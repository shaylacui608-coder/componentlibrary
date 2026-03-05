import styles from './ComponentCard.module.css'

interface Props {
  title: string
  titleEn?: string
  figmaId?: string
  preview: React.ReactNode
  previewScale?: number
  previewBg?: string
  onClick: () => void
}

export function ComponentCard({
  title,
  titleEn,
  figmaId,
  preview,
  previewScale = 0.55,
  previewBg,
  onClick,
}: Props) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div
        className={styles.previewArea}
        style={previewBg ? { background: previewBg } : undefined}
      >
        <div
          className={styles.previewContent}
          style={{ transform: `scale(${previewScale})` }}
        >
          {preview}
        </div>
      </div>
      <div className={styles.info}>
        <div className={styles.names}>
          <span className={styles.title}>{title}</span>
          {titleEn && <span className={styles.titleEn}>{titleEn}</span>}
        </div>
        {figmaId && <span className={styles.figmaId}>{figmaId}</span>}
      </div>
    </div>
  )
}
