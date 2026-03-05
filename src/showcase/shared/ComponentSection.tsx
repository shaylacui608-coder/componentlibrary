import styles from './ComponentSection.module.css'

interface Variant {
  label: string
  node: React.ReactNode
}

interface Props {
  title: string
  titleEn?: string
  figmaId?: string
  description?: string
  variants: Variant[]
  columns?: number
}

export function ComponentSection({
  title,
  titleEn,
  figmaId,
  description,
  variants,
  columns = 3,
}: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.titles}>
          <h2 className={styles.title}>{title}</h2>
          {titleEn && <span className={styles.titleEn}>{titleEn}</span>}
        </div>
        {figmaId && (
          <span className={styles.figmaId}>Figma {figmaId}</span>
        )}
      </div>
      {description && <p className={styles.description}>{description}</p>}
      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {variants.map((v) => (
          <div key={v.label} className={styles.cell}>
            <div className={styles.preview}>{v.node}</div>
            <span className={styles.label}>{v.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
