import { useState, useRef } from 'react'
import styles from './FacadePhoto.module.css'
import { BorderTrail } from '../../../shared/BorderTrail'

interface Props {
  mode?: 'single' | 'multi'
  maxPhotos?: number
  forceError?: boolean
  errorText?: string
}

export function FacadePhoto({
  mode = 'single',
  maxPhotos = 10,
  forceError = false,
  errorText = '这是行报错文案',
}: Props) {
  const [photos, setPhotos] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const openPicker = () => inputRef.current?.click()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return
    setUploading(true)
    const newUrls = files.map((f) => URL.createObjectURL(f))
    e.target.value = ''
    setTimeout(() => {
      setPhotos((prev) => {
        const combined = [...prev, ...newUrls]
        return mode === 'single' ? combined.slice(-1) : combined.slice(0, maxPhotos)
      })
      setUploading(false)
    }, 1200)
  }

  const removePhoto = (e: React.MouseEvent, index: number) => {
    e.stopPropagation()
    setPhotos((prev) => {
      const next = [...prev]
      URL.revokeObjectURL(next[index])
      next.splice(index, 1)
      return next
    })
  }

  const isEmpty = photos.length === 0
  const isFull = photos.length >= maxPhotos
  const showError = forceError && !uploading

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.tile} ${showError ? styles.tileError : ''}`}
        onClick={isEmpty && !uploading ? openPicker : undefined}
        style={{ cursor: isEmpty && !uploading ? 'pointer' : 'default' }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple={mode === 'multi'}
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        {/* ── Empty + Uploading: fan cards always visible ── */}
        {isEmpty && (
          <>
            <div className={styles.fanWrapper}>
              <div className={`${styles.fanCard} ${styles.fanLeft}`}>
                <img src="/pictureupload/门脸照片素材.png" className={styles.fanImg} alt="" />
                {uploading && <BorderTrail size={32} duration={2.5} delay={0} borderRadius="8px" />}
              </div>
              <div className={`${styles.fanCard} ${styles.fanCenter}`}>
                <img src="/pictureupload/门脸照片素材.png" className={styles.fanImg} alt="" />
                {uploading && <BorderTrail size={32} duration={2.5} delay={0.5} borderRadius="8px" />}
              </div>
              <div className={`${styles.fanCard} ${styles.fanRight}`}>
                <img src="/pictureupload/门脸照片素材.png" className={styles.fanImg} alt="" />
                {uploading && <BorderTrail size={32} duration={2.5} delay={1} borderRadius="8px" />}
              </div>
            </div>

            {!uploading && (
              <button className={styles.uploadBtn} onClick={openPicker}>
                <img src="/icon/camera.svg" className={styles.uploadBtnIcon} alt="" />
                点击上传
              </button>
            )}
            {uploading && (
              <span className={styles.uploadingText}>上传中...</span>
            )}
          </>
        )}

        {/* ── Single uploaded ── */}
        {mode === 'single' && !isEmpty && !uploading && (
          <>
            <img src={photos[0]} className={styles.fullPhoto} alt="已上传" />
            <button className={styles.deleteBtn} onClick={(e) => removePhoto(e, 0)}><img src="/icon/ic-delete.png" className={styles.deleteBtnIcon} alt="" /></button>
            <button className={styles.reEnterBtn} onClick={(e) => removePhoto(e, 0)}>重新输入</button>
          </>
        )}

        {/* ── Multi uploaded ── */}
        {mode === 'multi' && !isEmpty && !uploading && (
          <div className={styles.multiGrid}>
            {photos.map((src, i) => (
              <div key={src} className={styles.thumb}>
                <img src={src} className={styles.thumbImg} alt={`照片${i + 1}`} />
                <button className={styles.thumbDelete} onClick={(e) => removePhoto(e, i)}>✕</button>
              </div>
            ))}
            {!isFull && (
              <button className={styles.addBtn} onClick={openPicker}>
                <span className={styles.addIcon}>+</span>
                <span className={styles.addLabel}>上传图片</span>
                <span className={styles.addCount}>({photos.length}/{maxPhotos})</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Error text below tile */}
      {showError && <p className={styles.errorText}>{errorText}</p>}
    </div>
  )
}
