import { useState } from 'react'
import { PageHeader } from '../../shared/PageHeader'
import { ComponentCard } from '../../shared/ComponentCard'
import { ComponentModal } from '../../shared/ComponentModal'
import { MapPicker } from '../../../components/atoms/MapPicker/MapPicker'
import gridStyles from '../../shared/cardGrid.module.css'

type MapState = 'default' | 'updated' | 'relocated' | 'operable' | 'not-updated'

export function MapPage() {
  const [openModal, setOpenModal] = useState(false)
  const [mapState, setMapState] = useState<MapState>('default')

  return (
    <div>
      <PageHeader
        title="地图选址"
        subtitle="地图位置选择组件 — 展示门店地理位置，支持拖拽重新定位。375×220px。"
      />

      <div className={gridStyles.cardGrid}>
        <ComponentCard title="地图选址" titleEn="Map Picker" figmaId="1:5334"
          preview={<MapPicker state="default" />}
          previewScale={0.52}
          onClick={() => setOpenModal(true)}
        />
      </div>

      <ComponentModal isOpen={openModal} onClose={() => setOpenModal(false)}
        title="地图选址" titleEn="Map Picker" figmaId="1:5334"
        description="门店地理位置展示与选址组件。375×220px。"
        controlGroups={[{ label: '状态', controls: [
          { type: 'radio', label: '显示状态',
            options: ['default', 'updated', 'relocated', 'operable', 'not-updated'],
            value: mapState, onChange: (v) => setMapState(v as MapState) },
        ]}]}
      >
        <MapPicker state={mapState} />
      </ComponentModal>
    </div>
  )
}
