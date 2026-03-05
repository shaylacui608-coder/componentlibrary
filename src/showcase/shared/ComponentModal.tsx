import { useEffect } from 'react'
import styles from './ComponentModal.module.css'
import type { Control } from './PlaygroundSection'

interface ControlGroup {
  label: string
  controls: Control[]
}

interface Props {
  isOpen: boolean
  onClose: () => void
  title: string
  titleEn?: string
  figmaId?: string
  description?: string
  controlGroups: ControlGroup[]
  children: React.ReactNode
}

export function ComponentModal({
  isOpen,
  onClose,
  title,
  titleEn,
  figmaId,
  description,
  controlGroups,
  children,
}: Props) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const hasControls = controlGroups.some((g) => g.controls.length > 0)

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.title}>{title}</span>
            {titleEn && <span className={styles.titleEn}>{titleEn}</span>}
            {figmaId && <span className={styles.figmaId}>Figma {figmaId}</span>}
          </div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {description && <p className={styles.description}>{description}</p>}

        {/* Body */}
        <div className={styles.body}>
          {/* Canvas */}
          <div className={styles.canvas}>
            {children}
          </div>

          {/* Controls panel */}
          {hasControls && (
            <div className={styles.controls}>
              {controlGroups.map((group) => (
                group.controls.length > 0 && (
                  <div key={group.label} className={styles.group}>
                    <span className={styles.groupLabel}>{group.label}</span>
                    {group.controls.map((ctrl) => (
                      <div key={ctrl.label} className={styles.control}>
                        {ctrl.type === 'toggle' && (
                          <label className={styles.toggleRow}>
                            <span className={styles.ctrlLabel}>{ctrl.label}</span>
                            <button
                              className={`${styles.toggle} ${ctrl.value ? styles.toggleOn : ''}`}
                              onClick={() => ctrl.onChange(!ctrl.value)}
                              role="switch"
                              aria-checked={ctrl.value}
                            >
                              <span className={styles.toggleThumb} />
                            </button>
                          </label>
                        )}

                        {ctrl.type === 'radio' && (
                          <div className={styles.radioGroup}>
                            <span className={styles.ctrlLabel}>{ctrl.label}</span>
                            <div className={styles.radioPills}>
                              {ctrl.options.map((opt) => (
                                <button
                                  key={opt}
                                  className={`${styles.pill} ${ctrl.value === opt ? styles.pillActive : ''}`}
                                  onClick={() => ctrl.onChange(opt)}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {ctrl.type === 'text' && (
                          <label className={styles.textRow}>
                            <span className={styles.ctrlLabel}>{ctrl.label}</span>
                            <input
                              className={styles.textInput}
                              value={ctrl.value}
                              onChange={(e) => ctrl.onChange(e.target.value)}
                            />
                          </label>
                        )}
                      </div>
                    ))}
                  </div>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
