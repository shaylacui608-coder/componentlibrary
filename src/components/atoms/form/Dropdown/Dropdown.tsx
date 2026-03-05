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
  const [selected, setSelected] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const state = disabled ? 'disabled' : forceError ? 'error' : open ? 'active' : selected ? 'selected' : 'default'

  return (
    <div className={`${styles.wrapper} ${styles[state]}`} ref={ref}>
      <div
        className={styles.row}
        onClick={() => !disabled && setOpen((o) => !o)}
      >
        <span className={styles.label}>{label}</span>
        <div className={styles.right}>
          <span className={`${styles.value} ${!selected ? styles.placeholder : ''}`}>
            {selected || '请选择'}
          </span>
          <span className={`${styles.arrow} ${open ? styles.arrowOpen : ''}`}>›</span>
        </div>
      </div>

      {open && (
        <ul className={styles.optionList}>
          {options.map((opt) => (
            <li
              key={opt}
              className={`${styles.option} ${selected === opt ? styles.optionSelected : ''}`}
              onClick={() => { setSelected(opt); setOpen(false) }}
            >
              {opt}
              {selected === opt && <span className={styles.checkmark}>✓</span>}
            </li>
          ))}
        </ul>
      )}

      {state === 'error' && <p className={styles.errorText}>{errorText}</p>}
      {state !== 'error' && showDescription && <p className={styles.descText}>{descriptionText}</p>}
    </div>
  )
}
