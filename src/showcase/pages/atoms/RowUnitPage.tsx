import { useState } from 'react'
import { PageHeader } from '../../shared/PageHeader'
import { ComponentCard } from '../../shared/ComponentCard'
import { ComponentModal } from '../../shared/ComponentModal'
import { RowUnit, type RowUnitType } from '../../../components/atoms/RowUnit/RowUnit'
import gridStyles from '../../shared/cardGrid.module.css'

const TYPE_OPTIONS: RowUnitType[] = ['text', 'map', 'qualification', 'id-card', 'multi-image']

const TYPE_LABELS: Record<RowUnitType, string> = {
  text: '文字信息',
  map: '地图',
  qualification: '资质信息',
  'id-card': '身份证',
  'multi-image': '多图',
}

export function RowUnitPage() {
  const [openModal, setOpenModal] = useState(false)
  const [rowType, setRowType] = useState<RowUnitType>('text')

  return (
    <div>
      <PageHeader
        title="行单元"
        subtitle="信息展示列表行 — 用于展示表单提交后的结构化信息，319×44px。"
      />

      <div className={gridStyles.cardGrid}>
        <ComponentCard
          title="行单元"
          preview={<div className={gridStyles.frame}><RowUnit type="text" label="执照名称" value="京东超市旗舰店" /></div>}
          previewScale={0.75}
          onClick={() => setOpenModal(true)}
        />
      </div>

      <ComponentModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title="行单元"
        controlGroups={[{
          label: '类型', controls: [
            {
              type: 'radio', label: '内容类型',
              options: TYPE_OPTIONS,
              value: rowType,
              onChange: (v) => setRowType(v as RowUnitType),
            },
          ],
        }]}
      >
        <div className={gridStyles.frame}>
          <RowUnit type={rowType} label="行单元名" />
        </div>
      </ComponentModal>
    </div>
  )
}
