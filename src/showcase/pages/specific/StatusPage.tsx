import { PageHeader } from '../../shared/PageHeader'
import styles from './InfoUploadPage.module.css'

export function StatusPage() {
  return (
    <div>
      <PageHeader
        title="状态信息展示"
        subtitle="提交后的信息审核展示面板 — 展示门店信息、营业执照、法人信息等各模块的审核状态卡片。"
      />
      <div className={styles.placeholder}>
        <p>🚧 具体组件正在构建中</p>
        <p className={styles.sub}>此页面将展示门店信息/营业执照/法人信息/行业资质/商标等状态卡片及报错状态。</p>
      </div>
    </div>
  )
}
