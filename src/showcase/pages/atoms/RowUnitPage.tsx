import { useState } from 'react'
import { PageHeader } from '../../shared/PageHeader'
import { ComponentCard } from '../../shared/ComponentCard'
import { ComponentModal } from '../../shared/ComponentModal'
import { RowUnit } from '../../../components/atoms/RowUnit/RowUnit'
import gridStyles from '../../shared/cardGrid.module.css'

export function RowUnitPage() {
  const [openModal, setOpenModal] = useState<string | null>(null)

  return (
    <div>
      <PageHeader
        title="行单元"
        subtitle="信息展示列表行 — 用于展示表单提交后的结构化信息，319×44px。"
      />

      <div className={gridStyles.cardGrid}>
        <ComponentCard title="行单元 · 内容类型" titleEn="Row Unit" figmaId="1:6660"
          preview={
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <RowUnit type="text" label="执照名称" value="京东超市旗舰店" />
              <RowUnit type="map" label="门店地址" />
            </div>
          }
          previewScale={0.65}
          onClick={() => setOpenModal('types')}
        />
        <ComponentCard title="行单元 · 问题提示" titleEn="Row Unit with Issue" figmaId="1:6660"
          preview={
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <RowUnit type="text" label="手机号" value="13398760987" hasIssue />
            </div>
          }
          previewScale={0.65}
          onClick={() => setOpenModal('issues')}
        />
      </div>

      <ComponentModal isOpen={openModal === 'types'} onClose={() => setOpenModal(null)}
        title="行单元 · 内容类型" titleEn="Row Unit" figmaId="1:6660"
        description="支持文字、地图、资质、身份证、多图等5种内容类型，319×44px。"
        controlGroups={[]}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: 319 }}>
          <RowUnit type="text" label="执照名称" value="京东超市旗舰店" />
          <RowUnit type="map" label="门店地址" />
          <RowUnit type="qualification" label="行业资质" />
          <RowUnit type="id-card" label="法人身份证" />
          <RowUnit type="multi-image" label="门脸照片" />
        </div>
      </ComponentModal>

      <ComponentModal isOpen={openModal === 'issues'} onClose={() => setOpenModal(null)}
        title="行单元 · 问题提示" titleEn="Row Unit with Issue" figmaId="1:6660"
        description="带问题提示标记的行单元，用于审核不通过时高亮显示。"
        controlGroups={[]}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: 319 }}>
          <RowUnit type="text" label="手机号" value="13398760987" hasIssue />
          <RowUnit type="map" label="门店地址" hasIssue />
        </div>
      </ComponentModal>
    </div>
  )
}
