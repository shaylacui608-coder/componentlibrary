import { useState } from 'react'
import { PageHeader } from '../../shared/PageHeader'
import { ComponentCard } from '../../shared/ComponentCard'
import { ComponentModal } from '../../shared/ComponentModal'
import { DocUploadTile } from '../../../components/atoms/doc-upload/DocUploadTile/DocUploadTile'
import gridStyles from '../../shared/cardGrid.module.css'

export function DocUploadPage() {
  const [openModal, setOpenModal] = useState<string | null>(null)
  const [licenseError, setLicenseError] = useState(false)
  const [idError, setIdError] = useState(false)
  const [hkError, setHkError] = useState(false)
  const [genericError, setGenericError] = useState(false)

  return (
    <div>
      <PageHeader
        title="资质上传"
        subtitle="证件类上传瓦片 — 点击瓦片选择本地图片，可预览上传效果。"
      />

      <div className={gridStyles.cardGrid}>
        <ComponentCard title="营业执照" titleEn="Business License" figmaId="1:4132"
          preview={<DocUploadTile imageSrc="/pictureupload/营业执照.png" width={336} height={236} borderRadius={12} />}
          previewScale={0.5}
          onClick={() => setOpenModal('license')}
        />
        <ComponentCard title="身份证" titleEn="ID Card" figmaId="1:4831"
          preview={
            <div style={{ display: 'flex', gap: 12 }}>
              <DocUploadTile imageSrc="/pictureupload/身份证证正面.png" width={164} height={104} borderRadius={8} />
              <DocUploadTile imageSrc="/pictureupload/身份证背面.png" width={164} height={104} borderRadius={8} />
            </div>
          }
          previewScale={0.5}
          onClick={() => setOpenModal('idcard')}
        />
        <ComponentCard title="港澳通行证" titleEn="HK / Macau Permit" figmaId="1:6460"
          preview={
            <div style={{ display: 'flex', gap: 12 }}>
              <DocUploadTile imageSrc="/pictureupload/港澳通行证正面.png" width={164} height={104} borderRadius={8} />
              <DocUploadTile imageSrc="/pictureupload/港澳通行证背面.png" width={164} height={104} borderRadius={8} />
            </div>
          }
          previewScale={0.5}
          onClick={() => setOpenModal('hkpermit')}
        />
        <ComponentCard title="通用证件" titleEn="Generic Document" figmaId="1:3288"
          preview={<DocUploadTile imageSrc="/pictureupload/通用证件类型.png" width={336} height={236} borderRadius={12} />}
          previewScale={0.5}
          onClick={() => setOpenModal('generic')}
        />
      </div>

      <ComponentModal isOpen={openModal === 'license'} onClose={() => setOpenModal(null)}
        title="营业执照" titleEn="Business License" figmaId="1:4132"
        description="营业执照扫描件上传，单面。336×236px，圆角 12px。点击上传真实图片。"
        controlGroups={[{ label: '状态', controls: [
          { type: 'toggle', label: '报错状态', value: licenseError, onChange: setLicenseError },
        ]}]}
      >
        <DocUploadTile imageSrc="/pictureupload/营业执照.png" imageAlt="营业执照样例"
          width={336} height={236} borderRadius={12} forceError={licenseError} />
      </ComponentModal>

      <ComponentModal isOpen={openModal === 'idcard'} onClose={() => setOpenModal(null)}
        title="身份证" titleEn="ID Card" figmaId="1:4831"
        description="居民身份证，人像面 + 国徽面。每张 164×104px，圆角 8px。"
        controlGroups={[{ label: '状态', controls: [
          { type: 'toggle', label: '报错状态', value: idError, onChange: setIdError },
        ]}]}
      >
        <div style={{ display: 'flex', gap: '12px' }}>
          <DocUploadTile imageSrc="/pictureupload/身份证证正面.png" imageAlt="身份证人像面"
            width={164} height={104} borderRadius={8} forceError={idError} />
          <DocUploadTile imageSrc="/pictureupload/身份证背面.png" imageAlt="身份证国徽面"
            width={164} height={104} borderRadius={8} forceError={idError} />
        </div>
      </ComponentModal>

      <ComponentModal isOpen={openModal === 'hkpermit'} onClose={() => setOpenModal(null)}
        title="港澳通行证" titleEn="HK / Macau Permit" figmaId="1:6460"
        description="港澳居民来往内地通行证，人像面 + 信息面。每张 164×104px，圆角 8px。"
        controlGroups={[{ label: '状态', controls: [
          { type: 'toggle', label: '报错状态', value: hkError, onChange: setHkError },
        ]}]}
      >
        <div style={{ display: 'flex', gap: '12px' }}>
          <DocUploadTile imageSrc="/pictureupload/港澳通行证正面.png" imageAlt="港澳通行证人像面"
            width={164} height={104} borderRadius={8} forceError={hkError} />
          <DocUploadTile imageSrc="/pictureupload/港澳通行证背面.png" imageAlt="港澳通行证信息面"
            width={164} height={104} borderRadius={8} forceError={hkError} />
        </div>
      </ComponentModal>

      <ComponentModal isOpen={openModal === 'generic'} onClose={() => setOpenModal(null)}
        title="通用证件" titleEn="Generic Document" figmaId="1:3288"
        description="其他类型证件的通用上传瓦片。336×236px，圆角 12px。"
        controlGroups={[{ label: '状态', controls: [
          { type: 'toggle', label: '报错状态', value: genericError, onChange: setGenericError },
        ]}]}
      >
        <DocUploadTile imageSrc="/pictureupload/通用证件类型.png" imageAlt="通用证件样例"
          width={336} height={236} borderRadius={12} forceError={genericError} />
      </ComponentModal>
    </div>
  )
}
