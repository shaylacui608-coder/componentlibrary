import styles from './IDCard.module.css'

export type IDCardSide = 'front' | 'back'
export type IDCardState = 'empty' | 'uploading' | 'uploaded' | 'error'

interface Props {
  side?: IDCardSide
  state?: IDCardState
  /** Show delete button on uploaded state */
  deletable?: boolean
}

function UploadTile({
  state,
  deletable,
}: {
  state: IDCardState
  deletable?: boolean
}) {
  return (
    <div className={`${styles.tile} ${styles[state]}`}>
      {state === 'empty' && (
        <>
          <img src="/assets/sample-license.png" className={styles.idPreview} alt="证件样例" />
          <button className={styles.uploadBtn}>
            <span className={styles.uploadBtnIcon}>📷</span>
            点击上传
          </button>
        </>
      )}
      {state === 'uploading' && (
        <>
          <span className={styles.spinner} />
          <span className={styles.uploadingText}>上传中...</span>
        </>
      )}
      {state === 'uploaded' && (
        <>
          <img src="/assets/sample-license.png" className={styles.idPreview} alt="证件预览" />
          {deletable && <button className={styles.deleteBtn}>🗑</button>}
          <button className={styles.reEnterBtn}>重新输入</button>
        </>
      )}
      {state === 'error' && (
        <>
          <img src="/assets/sample-license.png" className={`${styles.idPreview} ${styles.idPreviewError}`} alt="证件预览" />
          <p className={styles.errorText}>无法识别，请重新上传</p>
          <button className={styles.reEnterBtn}>重新输入</button>
        </>
      )}
    </div>
  )
}

export function IDCard({
  side = 'front',
  state = 'empty',
  deletable = true,
}: Props) {
  if (side === 'front') {
    return <UploadTile state={state} deletable={deletable} />
  }
  return <UploadTile state={state} deletable={deletable} />
}
