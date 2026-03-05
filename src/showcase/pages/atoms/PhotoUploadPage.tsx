import { useState } from 'react'
import { PageHeader } from '../../shared/PageHeader'
import { ComponentCard } from '../../shared/ComponentCard'
import { ComponentModal } from '../../shared/ComponentModal'
import { FacadePhoto } from '../../../components/atoms/photo-upload/FacadePhoto/FacadePhoto'
import { PhotoTile } from '../../../components/atoms/photo-upload/PhotoTile/PhotoTile'
import gridStyles from '../../shared/cardGrid.module.css'

export function PhotoUploadPage() {
  const [openModal, setOpenModal] = useState<string | null>(null)

  // FacadePhoto controls
  const [facadeMode, setFacadeMode] = useState<'single' | 'multi'>('single')
  const [facadeError, setFacadeError] = useState(false)
  const [facadeErrorText, setFacadeErrorText] = useState('这是行报错文案')

  return (
    <div>
      <PageHeader
        title="图片上传"
        subtitle="图片/视频上传瓦片 — 用于门脸照片、通用照片网格及视频上传场景。"
      />

      <div className={gridStyles.cardGrid}>
        <ComponentCard title="门脸图" titleEn="Facade Photo" figmaId="1:4287"
          preview={<FacadePhoto />}
          previewScale={0.55}
          onClick={() => setOpenModal('facade')}
        />
        <ComponentCard title="照片" titleEn="Photo Tile" figmaId="1:5937"
          preview={
            <div style={{ display: 'flex', gap: 8 }}>
              <PhotoTile state="empty" count="0/10" />
              <PhotoTile state="uploaded" />
            </div>
          }
          previewScale={0.9}
          onClick={() => setOpenModal('photo')}
        />
        <ComponentCard title="普通视频" titleEn="Video Upload" figmaId="1:5858"
          preview={<PhotoTile state="empty" count="0/1" />}
          previewScale={1.0}
          onClick={() => setOpenModal('video')}
        />
      </div>

      <ComponentModal isOpen={openModal === 'facade'} onClose={() => setOpenModal(null)}
        title="门脸图" titleEn="Facade Photo" figmaId="1:4287 + 1:5806"
        description="门店正面照片上传，335×188px，圆角 12px。支持单张或多张模式。"
        controlGroups={[
          { label: '模式', controls: [
            { type: 'radio', label: '上传模式', options: ['single', 'multi'],
              value: facadeMode, onChange: (v) => setFacadeMode(v as 'single' | 'multi') },
          ]},
          { label: '状态', controls: [
            { type: 'toggle', label: '报错状态', value: facadeError, onChange: setFacadeError },
            { type: 'text', label: '报错文案', value: facadeErrorText, onChange: setFacadeErrorText },
          ]},
        ]}
      >
        <FacadePhoto mode={facadeMode} maxPhotos={10} forceError={facadeError} errorText={facadeErrorText} />
      </ComponentModal>

      <ComponentModal isOpen={openModal === 'photo'} onClose={() => setOpenModal(null)}
        title="照片" titleEn="Photo Tile" figmaId="1:5937"
        description="通用照片上传瓦片，80×80px。"
        controlGroups={[]}
      >
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <PhotoTile state="empty" count="0/10" />
          <PhotoTile state="uploading" />
          <PhotoTile state="uploaded" />
          <PhotoTile state="error" />
        </div>
      </ComponentModal>

      <ComponentModal isOpen={openModal === 'video'} onClose={() => setOpenModal(null)}
        title="普通视频" titleEn="Video Upload" figmaId="1:5858"
        description="视频文件上传瓦片，4种状态。"
        controlGroups={[]}
      >
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <PhotoTile state="empty" count="0/1" />
          <PhotoTile state="uploading" />
          <PhotoTile state="uploaded" />
          <PhotoTile state="error" />
        </div>
      </ComponentModal>
    </div>
  )
}
