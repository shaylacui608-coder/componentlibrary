import { useState, useRef } from 'react'
import styles from './DocUploadTile.module.css'
import { BorderTrail } from '../../../shared/BorderTrail'

type State = 'empty' | 'uploading' | 'uploaded' | 'error'

interface Props {
  /** Placeholder illustration shown before upload */
  imageSrc: string
  imageAlt?: string
  width: number
  height: number
  borderRadius?: number
  /** Force error state regardless of upload status */
  forceError?: boolean
}

export function DocUploadTile({
  imageSrc,
  imageAlt = '证件样例',
  width,
  height,
  borderRadius = 8,
  forceError = false,
}: Props) {
  const [internalState, setInternalState] = useState<State>('empty')
  const [uploadedSrc, setUploadedSrc] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const state: State = forceError ? 'error' : internalState

  const openPicker = () => inputRef.current?.click()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    setInternalState('uploading')
    e.target.value = ''
    setTimeout(() => {
      setUploadedSrc((prev) => { if (prev) URL.revokeObjectURL(prev); return objectUrl })
      setInternalState('uploaded')
    }, 1200)
  }

  const reset = (ev: React.MouseEvent) => {
    ev.stopPropagation()
    if (uploadedSrc) URL.revokeObjectURL(uploadedSrc)
    setUploadedSrc(null)
    setInternalState('empty')
  }

  // Image shown in error state: uploaded photo if available, else placeholder
  const errorImgSrc = uploadedSrc ?? imageSrc

  return (
    <div
      className={`${styles.tile} ${styles[state]}`}
      style={{ width, height, borderRadius }}
      onClick={state === 'empty' ? openPicker : undefined}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {state === 'empty' && (
        <>
          <img src={imageSrc} className={styles.preview} alt={imageAlt} />
          <button className={styles.uploadBtn} onClick={openPicker}>
            <img src="/icon/camera.svg" className={styles.uploadBtnIcon} alt="" />
            点击上传
          </button>
        </>
      )}

      {state === 'uploading' && (
        <>
          <BorderTrail size={60} duration={3.5} />
          <span className={styles.spinner} />
          <span className={styles.uploadingText}>上传中...</span>
        </>
      )}

      {state === 'uploaded' && uploadedSrc && (
        <>
          <img src={uploadedSrc} className={styles.preview} alt="已上传" />
          <button className={styles.deleteBtn} onClick={reset}>✕</button>
          <button className={styles.reEnterBtn} onClick={reset}>重新上传</button>
        </>
      )}

      {state === 'error' && (
        <>
          <img src={errorImgSrc} className={`${styles.preview} ${styles.previewError}`} alt="上传失败" />
          <p className={styles.errorText}>无法识别，请重新上传</p>
          <button className={styles.reEnterBtn} onClick={reset}>重新上传</button>
        </>
      )}
    </div>
  )
}
