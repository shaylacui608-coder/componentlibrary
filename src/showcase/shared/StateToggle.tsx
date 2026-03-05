import styles from './StateToggle.module.css'

interface Props<T extends string> {
  options: T[]
  value: T
  onChange: (v: T) => void
  label?: string
}

export function StateToggle<T extends string>({ options, value, onChange, label }: Props<T>) {
  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.pills}>
        {options.map((opt) => (
          <button
            key={opt}
            className={`${styles.pill} ${value === opt ? styles.active : ''}`}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}
