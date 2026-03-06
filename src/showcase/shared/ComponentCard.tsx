import styles from './ComponentCard.module.css'

interface Props {
  title: string
  titleEn?: string
  figmaId?: string
  preview?: React.ReactNode
  previewScale?: number
  previewBg?: string
  onClick: () => void
}

export function ComponentCard({
  title,
  preview,
  previewScale = 0.55,
  onClick,
}: Props) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.previewArea}>
        <div
          className={styles.previewContent}
          style={{ transform: `scale(${previewScale})` }}
        >
          {preview}
        </div>
      </div>
      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
      </div>
    </div>
  )
}
