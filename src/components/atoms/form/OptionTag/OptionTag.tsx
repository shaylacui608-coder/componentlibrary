import { useState } from 'react'
import styles from './OptionTag.module.css'

interface Props {
  label?: string
  options?: string[]
  defaultValue?: string
  disabled?: boolean
  forceError?: boolean
  errorText?: string
}

export function OptionTag({
  label = '有效日期',
  options = ['截止日期', '永久有效'],
  defaultValue,
  disabled = false,
  forceError = false,
  errorText = '报错文案超过一行可折行',
}: Props) {
  const [value, setValue] = useState<string | undefined>(defaultValue ?? options[0])

  return (
    <div className={`${styles.wrapper} ${forceError ? styles.error : ''}`}>
      <div className={`${styles.row} ${disabled ? styles.disabled : ''}`}>
        <div className={styles.labelArea}>
          <span className={styles.label}>{label}</span>
        </div>
        <div className={styles.tagsArea}>
          {options.map((opt) => (
            <button
              key={opt}
              className={`${styles.tag} ${value === opt ? styles.selected : ''}`}
              onClick={() => !disabled && setValue(opt)}
              disabled={disabled}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      {forceError && <p className={styles.errorText}>{errorText}</p>}
    </div>
  )
}
