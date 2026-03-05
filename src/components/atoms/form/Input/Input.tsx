import { useState } from 'react'
import styles from './Input.module.css'

interface Props {
  label?: string
  optional?: boolean
  suffix?: string
  showDescription?: boolean
  descriptionText?: string
  errorText?: string
  forceError?: boolean
  disabled?: boolean
}

export function Input({
  label = '执照名称',
  optional = false,
  suffix,
  showDescription = false,
  descriptionText = '描述提示文案超过一行可折行，可以用橙色标注重点',
  errorText = '报错文案超过一行可折行',
  forceError = false,
  disabled = false,
}: Props) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)

  const state = disabled
    ? 'disabled'
    : forceError
    ? 'error'
    : focused
    ? 'active'
    : value
    ? 'filled'
    : 'default'

  return (
    <div className={`${styles.wrapper} ${styles[state]}`}>
      <div className={styles.row}>
        <div className={styles.labelArea}>
          <span className={styles.label}>{label}</span>
          {optional && <span className={styles.optional}>（选填）</span>}
        </div>
        <div className={styles.inputArea}>
          <input
            className={styles.input}
            value={value}
            placeholder="请输入"
            disabled={disabled}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          {suffix && <span className={styles.suffix}>{suffix}</span>}
          {!value && !focused && <span className={styles.arrow}>›</span>}
        </div>
      </div>
      {state === 'error' && <p className={styles.errorText}>{errorText}</p>}
      {state !== 'error' && showDescription && (
        <p className={styles.descText}>{descriptionText}</p>
      )}
    </div>
  )
}
