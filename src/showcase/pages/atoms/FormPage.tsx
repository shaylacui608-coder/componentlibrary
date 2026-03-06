import { useState } from 'react'
import { PageHeader } from '../../shared/PageHeader'
import { ComponentCard } from '../../shared/ComponentCard'
import { ComponentModal } from '../../shared/ComponentModal'
import { Input } from '../../../components/atoms/form/Input/Input'
import { Dropdown } from '../../../components/atoms/form/Dropdown/Dropdown'
import { OptionTag } from '../../../components/atoms/form/OptionTag/OptionTag'
import gridStyles from '../../shared/cardGrid.module.css'

export function FormPage() {
  const [openModal, setOpenModal] = useState<string | null>(null)

  // Input controls
  const [inputOptional, setInputOptional] = useState(false)
  const [inputShowDesc, setInputShowDesc] = useState(false)
  const [inputForceError, setInputForceError] = useState(false)
  const [inputDisabled, setInputDisabled] = useState(false)
  const [inputSuffix, setInputSuffix] = useState('')
  const [inputLabel, setInputLabel] = useState('执照名称')

  // Dropdown controls
  const [dropForceError, setDropForceError] = useState(false)
  const [dropDisabled, setDropDisabled] = useState(false)
  const [dropShowDesc, setDropShowDesc] = useState(false)

  // OptionTag controls
  const [tagDisabled, setTagDisabled] = useState(false)
  const [tagForceError, setTagForceError] = useState(false)

  return (
    <div>
      <PageHeader
        title="入驻表单"
        subtitle="表单输入控件 — 用于商户注册信息填写流程中的各类表单行。"
      />

      <div className={gridStyles.cardGrid}>
        <ComponentCard
          title="输入框"
          preview={<div className={gridStyles.frame}><Input /></div>}
          previewScale={0.6}
          onClick={() => setOpenModal('input')}
        />
        <ComponentCard
          title="下拉菜单"
          preview={<div className={gridStyles.frame}><Dropdown label="经营类目" /></div>}
          previewScale={0.6}
          onClick={() => setOpenModal('dropdown')}
        />
        <ComponentCard
          title="标签项"
          preview={<div className={gridStyles.frame}><OptionTag /></div>}
          previewScale={0.9}
          onClick={() => setOpenModal('optiontag')}
        />
      </div>

      <ComponentModal
        isOpen={openModal === 'input'} onClose={() => setOpenModal(null)}
        title="输入框"
        controlGroups={[
          { label: '属性', controls: [
            { type: 'toggle', label: '选填', value: inputOptional, onChange: setInputOptional },
            { type: 'toggle', label: '描述说明', value: inputShowDesc, onChange: setInputShowDesc },
            { type: 'text', label: '后缀', value: inputSuffix, onChange: setInputSuffix },
            { type: 'text', label: '标签文字', value: inputLabel, onChange: setInputLabel },
          ]},
          { label: '状态', controls: [
            { type: 'toggle', label: '报错状态', value: inputForceError, onChange: setInputForceError },
            { type: 'toggle', label: '禁用', value: inputDisabled, onChange: setInputDisabled },
          ]},
        ]}
      >
        <div className={gridStyles.frame}>
          <Input label={inputLabel} optional={inputOptional} showDescription={inputShowDesc}
            forceError={inputForceError} disabled={inputDisabled} suffix={inputSuffix || undefined} />
        </div>
      </ComponentModal>

      <ComponentModal
        isOpen={openModal === 'dropdown'} onClose={() => setOpenModal(null)}
        title="下拉菜单"
        controlGroups={[
          { label: '属性', controls: [
            { type: 'toggle', label: '描述说明', value: dropShowDesc, onChange: setDropShowDesc },
          ]},
          { label: '状态', controls: [
            { type: 'toggle', label: '报错状态', value: dropForceError, onChange: setDropForceError },
            { type: 'toggle', label: '禁用', value: dropDisabled, onChange: setDropDisabled },
          ]},
        ]}
      >
        <div className={gridStyles.frame}>
          <Dropdown label="经营类目" showDescription={dropShowDesc}
            forceError={dropForceError} disabled={dropDisabled}
            options={['购物/眼镜/眼镜店', '餐饮/快餐/汉堡', '生活服务/家政', '休闲娱乐/KTV']} />
        </div>
      </ComponentModal>

      <ComponentModal
        isOpen={openModal === 'optiontag'} onClose={() => setOpenModal(null)}
        title="标签项"
        controlGroups={[
          { label: '状态', controls: [
            { type: 'toggle', label: '禁用', value: tagDisabled, onChange: setTagDisabled },
            { type: 'toggle', label: '报错状态', value: tagForceError, onChange: setTagForceError },
          ]},
        ]}
      >
        <div className={gridStyles.frame}>
          <OptionTag disabled={tagDisabled} forceError={tagForceError} />
        </div>
      </ComponentModal>
    </div>
  )
}
