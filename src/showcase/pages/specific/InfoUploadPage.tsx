import { PageHeader } from '../../shared/PageHeader'
import styles from './InfoUploadPage.module.css'

export function InfoUploadPage() {
  return (
    <div>
      <PageHeader
        title="信息上传组件"
        subtitle="完整的信息录入表单页 — 由上传瓦片 + 表单输入行 + OCR识别提示 + 资质要求说明组合而成。"
      />
      <div className={styles.placeholder}>
        <p>🚧 具体组件正在构建中</p>
        <p className={styles.sub}>此页面将展示：营业执照、门脸照片、法人身份证、行业资质的完整上传表单。</p>
      </div>
    </div>
  )
}
