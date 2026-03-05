import { PageHeader } from '../shared/PageHeader'
import styles from './TokensPage.module.css'

const colorGroups = [
  {
    label: 'Primary',
    tokens: [
      { name: '--color-primary', hex: '#0087ff', label: '主色' },
      { name: '--color-primary-light', hex: '#f0fbff', label: '主色浅背景' },
    ],
  },
  {
    label: 'Text',
    tokens: [
      { name: '--color-text', hex: '#101011', label: '主文字' },
      { name: '--color-text-secondary', hex: '#64676c', label: '次要文字' },
      { name: '--color-text-hint', hex: '#95989d', label: '提示/占位' },
      { name: '--color-text-disabled', hex: '#d0d2d8', label: '禁用' },
      { name: '--color-text-inverse', hex: '#ffffff', label: '反色', dark: true },
    ],
  },
  {
    label: 'Surface',
    tokens: [
      { name: '--color-surface', hex: '#ffffff', label: '卡片/弹窗' },
      { name: '--color-surface-bg', hex: '#f7f9fc', label: '页面背景' },
    ],
  },
  {
    label: 'Border & Divider',
    tokens: [
      { name: '--color-border', hex: '#d3d9e0', label: '输入框边框' },
      { name: '--color-divider', hex: '#eaecef', label: '列表分割线' },
      { name: '--color-divider-section', hex: '#e4e6ec', label: '区块分割线' },
    ],
  },
  {
    label: 'Status',
    tokens: [
      { name: '--color-danger', hex: '#f04330', label: '错误/危险' },
      { name: '--color-warning', hex: '#fa6c00', label: '警示' },
    ],
  },
]

const typeScale = [
  { name: '--text-xs', size: '10px', lh: '14px', weight: '400', label: '微标签 / Micro' },
  { name: '--text-sm', size: '12px', lh: '18px', weight: '400', label: '说明文案 / Caption' },
  { name: '--text-md', size: '13px', lh: '20px', weight: '400', label: '次要正文 / Secondary body' },
  { name: '--text-base', size: '14px', lh: '22px', weight: '400', label: '正文 / Body' },
  { name: '--text-lg', size: '15px', lh: '22px', weight: '400 / 500', label: '列表标题 / Title' },
]

const spacingScale = [2, 4, 6, 8, 10, 12, 14, 20]
const radii = [
  { name: '--radius-sm', value: '4px', label: '卡片 / 缩略图' },
  { name: '--radius-md', value: '5px', label: 'Toast / 面板' },
  { name: '--radius-pill', value: '999px', label: '标签 / 胶囊按钮' },
]

export function TokensPage() {
  return (
    <div>
      <PageHeader
        title="Design Tokens"
        subtitle="所有设计变量 — 颜色、字体、间距、圆角。基于 Figma 文件 u2BbbcOs58VrEgThdkBPSW 提取。"
      />

      {/* Colors */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Colors</h2>
        {colorGroups.map((group) => (
          <div key={group.label} className={styles.colorGroup}>
            <h3 className={styles.groupLabel}>{group.label}</h3>
            <div className={styles.swatchRow}>
              {group.tokens.map((t) => (
                <div key={t.name} className={styles.swatch}>
                  <div
                    className={`${styles.swatchColor} ${t.dark ? styles.swatchDark : ''}`}
                    style={{ background: t.hex }}
                  />
                  <div className={styles.swatchMeta}>
                    <span className={styles.swatchHex}>{t.hex}</span>
                    <span className={styles.swatchLabel}>{t.label}</span>
                    <span className={styles.swatchVar}>{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Gradient */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Gradient</h2>
        <div className={styles.gradientCard}>
          <div className={styles.gradientSwatch} />
          <div className={styles.swatchMeta}>
            <span className={styles.swatchLabel}>按钮渐变色</span>
            <span className={styles.swatchVar}>--color-primary-gradient</span>
            <span className={styles.swatchHex}>linear-gradient(90deg, #00a1ff, #0087ff)</span>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Typography</h2>
        <p className={styles.fontNote}>Font family: <strong>PingFang SC</strong> · letter-spacing: 0</p>
        <div className={styles.typeTable}>
          {typeScale.map((t) => (
            <div key={t.name} className={styles.typeRow}>
              <div className={styles.typeMeta}>
                <span className={styles.typeVar}>{t.name}</span>
                <span className={styles.typeSpec}>{t.size} / {t.lh} · {t.weight}</span>
              </div>
              <div
                className={styles.typeSample}
                style={{ fontSize: t.size, lineHeight: t.lh }}
              >
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spacing */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Spacing</h2>
        <div className={styles.spacingList}>
          {spacingScale.map((v, i) => (
            <div key={v} className={styles.spacingRow}>
              <span className={styles.spacingVar}>--space-{i + 1}</span>
              <span className={styles.spacingValue}>{v}px</span>
              <div className={styles.spacingBar} style={{ width: `${v * 3}px` }} />
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Border Radius</h2>
        <div className={styles.radiiRow}>
          {radii.map((r) => (
            <div key={r.name} className={styles.radiusCard}>
              <div
                className={styles.radiusBox}
                style={{ borderRadius: r.value }}
              />
              <span className={styles.radiusVar}>{r.name}</span>
              <span className={styles.radiusValue}>{r.value}</span>
              <span className={styles.radiusLabel}>{r.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
