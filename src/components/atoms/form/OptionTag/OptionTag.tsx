import styles from './OptionTag.module.css'

export type OptionTagType = 'single' | 'multi' | 'single-light'
export type OptionTagState = 'default' | 'selected' | 'disabled'
export type OptionTagSize = 'large' | 'medium' | 'small'

interface Props {
  type?: OptionTagType
  state?: OptionTagState
  size?: OptionTagSize
  label?: string
  onClick?: () => void
}

export function OptionTag({
  type = 'single',
  state = 'default',
  size = 'medium',
  label = '选项',
  onClick,
}: Props) {
  return (
    <div
      className={`${styles.tag} ${styles[type]} ${styles[state]} ${styles[size]}`}
      onClick={state !== 'disabled' ? onClick : undefined}
      style={onClick && state !== 'disabled' ? { cursor: 'pointer' } : undefined}
    >
      {type === 'multi' && (
        <span className={styles.checkbox}>
          {state === 'selected' && '✓'}
        </span>
      )}
      {type === 'single' && (
        <span className={styles.radio}>
          {state === 'selected' && <span className={styles.radioDot} />}
        </span>
      )}
      <span className={styles.label}>{label}</span>
    </div>
  )
}
