import { useState, useRef, useEffect } from 'react'
import styles from './Dropdown.module.css'

interface Props {
  label?: string
  options?: string[]
  showDescription?: boolean
  descriptionText?: string
  errorText?: string
  forceError?: boolean
  disabled?: boolean
}

export function Dropdown({
  label = '经营类目',
  options = ['购物/眼镜/眼镜店', '餐饮/快餐/汉堡', '生活服务/洗衣', '娱乐/电影院'],
  showDescription = false,
  descriptionText = '描述提示文案超过一行可折行',
  errorText = '请选择经营类目',
  forceError = false,
  disabled = false,
}: Props) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const state = disabled ? 'disabled' : forceError ? 'error' : open ? 'active' : value ? 'selected' : 'default'

  return (
    <div className={`${styles.wrapper} ${styles[state]}`} ref={ref}>
      <div className={styles.row}>
        <div className={styles.labelArea}>
          <span className={styles.label}>{label}</span>
        </div>
        <input
          className={styles.input}
          value={value}
          placeholder="请选择"
          disabled={disabled}
          onChange={(e) => setValue(e.target.value)}
          onClick={() => !disabled && setOpen(true)}
          onFocus={() => !disabled && setOpen(true)}
        />
        <img
          src="/icon/arrow.svg"
          className={`${styles.arrow} ${open ? styles.arrowOpen : ''}`}
          alt=""
          onClick={(e) => { e.stopPropagation(); !disabled && setOpen((o) => !o) }}
        />
      </div>

      {open && (
        <ul className={styles.optionList}>
          {options.map((opt) => (
            <li
              key={opt}
              className={`${styles.option} ${value === opt ? styles.optionSelected : ''}`}
              onClick={() => { setValue(opt); setOpen(false) }}
            >
              {opt}
              {value === opt && <span className={styles.checkmark}>✓</span>}
            </li>
          ))}
        </ul>
      )}

      {state === 'error' && <p className={styles.errorText}>{errorText}</p>}
      {state !== 'error' && showDescription && <p className={styles.descText}>{descriptionText}</p>}
    </div>
  )
}
