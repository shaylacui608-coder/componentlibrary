import styles from './PlaygroundSection.module.css'

interface ToggleControl {
  type: 'toggle'
  label: string
  value: boolean
  onChange: (v: boolean) => void
}

interface RadioControl {
  type: 'radio'
  label: string
  options: string[]
  value: string
  onChange: (v: string) => void
}

interface TextControl {
  type: 'text'
  label: string
  value: string
  onChange: (v: string) => void
}

export type Control = ToggleControl | RadioControl | TextControl

interface ControlGroup {
  label: string
  controls: Control[]
}

interface Props {
  title: string
  titleEn?: string
  figmaId?: string
  description?: string
  controlGroups: ControlGroup[]
  children: React.ReactNode
  /** Width of the preview area. Default: 375px (mobile width) */
  previewWidth?: number
}

export function PlaygroundSection({
  title,
  titleEn,
  figmaId,
  description,
  controlGroups,
  children,
  previewWidth = 375,
}: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.titles}>
          <h2 className={styles.title}>{title}</h2>
          {titleEn && <span className={styles.titleEn}>{titleEn}</span>}
        </div>
        {figmaId && <span className={styles.figmaId}>Figma {figmaId}</span>}
      </div>
      {description && <p className={styles.description}>{description}</p>}

      <div className={styles.body}>
        {/* Live preview */}
        <div className={styles.preview} style={{ maxWidth: previewWidth }}>
          {children}
        </div>

        {/* Controls panel */}
        <div className={styles.controls}>
          {controlGroups.map((group) => (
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
          ))}
        </div>
      </div>
    </section>
  )
}
