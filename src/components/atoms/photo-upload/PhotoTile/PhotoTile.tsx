import styles from './PhotoTile.module.css'

export type PhotoTileState = 'empty' | 'uploading' | 'uploaded' | 'error'

interface Props {
  state?: PhotoTileState
  count?: string
}

export function PhotoTile({ state = 'empty', count = '0/10' }: Props) {
  return (
    <div className={`${styles.tile} ${styles[state]}`}>
      {state === 'empty' && (
        <>
          <span className={styles.plus}>+</span>
          <span className={styles.label}>上传图片</span>
          <span className={styles.count}>（{count}）</span>
        </>
      )}
      {state === 'uploading' && (
        <>
          <span className={styles.spinner} />
          <span className={styles.uploadingText}>上传中</span>
        </>
      )}
      {state === 'uploaded' && (
        <>
          <div className={styles.photo} />
          <button className={styles.deleteBtn}>✕</button>
        </>
      )}
      {state === 'error' && (
        <>
          <div className={`${styles.photo} ${styles.photoError}`} />
          <button className={styles.deleteBtn}>✕</button>
          <p className={styles.errorText}>报错文案</p>
        </>
      )}
    </div>
  )
}
