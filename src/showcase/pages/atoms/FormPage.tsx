import { useState } from 'react'
import { PageHeader } from '../../shared/PageHeader'
import { ComponentCard } from '../../shared/ComponentCard'
import { ComponentModal } from '../../shared/ComponentModal'
import { Input } from '../../../components/atoms/form/Input/Input'
import { Dropdown } from '../../../components/atoms/form/Dropdown/Dropdown'
import { OptionTag, type OptionTagType, type OptionTagSize } from '../../../components/atoms/form/OptionTag/OptionTag'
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
  const [tagType, setTagType] = useState<OptionTagType>('single')
  const [tagSize, setTagSize] = useState<OptionTagSize>('medium')
  const [tagDisabled, setTagDisabled] = useState(false)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const tagOptions = ['选项A', '选项B', '选项C', '选项D']

  const handleTagClick = (label: string) => {
    if (tagDisabled) return
    if (tagType === 'multi') {
      setSelectedTags((prev) =>
        prev.includes(label) ? prev.filter((t) => t !== label) : [...prev, label]
      )
    } else {
      setSelectedTags((prev) => (prev.includes(label) ? [] : [label]))
    }
  }

  return (
    <div>
      <PageHeader
        title="入驻表单"
        subtitle="表单输入控件 — 用于商户注册信息填写流程中的各类表单行。"
      />

      <div className={gridStyles.cardGrid}>
        <ComponentCard
          title="输入框" titleEn="Input" figmaId="1:5527"
          preview={<Input />}
          previewScale={0.6}
          onClick={() => setOpenModal('input')}
        />
        <ComponentCard
          title="下拉菜单" titleEn="Dropdown" figmaId="1:5568"
          preview={<Dropdown label="经营类目" />}
          previewScale={0.6}
          onClick={() => setOpenModal('dropdown')}
        />
        <ComponentCard
          title="标签项 / 选项卡" titleEn="Option Tag" figmaId="1:218"
          preview={
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', width: 240 }}>
              {['选项A', '选项B', '选项C'].map((opt) => (
                <OptionTag key={opt} type="single" state={opt === '选项A' ? 'selected' : 'default'} size="medium" label={opt} />
              ))}
            </div>
          }
          previewScale={0.9}
          onClick={() => setOpenModal('optiontag')}
        />
      </div>

      <ComponentModal
        isOpen={openModal === 'input'} onClose={() => setOpenModal(null)}
        title="输入框" titleEn="Input" figmaId="1:5527"
        description="表单行输入框，支持带后缀、报错提示和描述说明。高度 48px，宽度 335px。"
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
        <Input label={inputLabel} optional={inputOptional} showDescription={inputShowDesc}
          forceError={inputForceError} disabled={inputDisabled} suffix={inputSuffix || undefined} />
      </ComponentModal>

      <ComponentModal
        isOpen={openModal === 'dropdown'} onClose={() => setOpenModal(null)}
        title="下拉菜单" titleEn="Dropdown" figmaId="1:5568"
        description="带箭头的选择行，点击弹出选项列表。高度 48px，宽度 335px。"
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
        <Dropdown label="经营类目" showDescription={dropShowDesc}
          forceError={dropForceError} disabled={dropDisabled}
          options={['购物/眼镜/眼镜店', '餐饮/快餐/汉堡', '生活服务/家政', '休闲娱乐/KTV']} />
      </ComponentModal>

      <ComponentModal
        isOpen={openModal === 'optiontag'} onClose={() => setOpenModal(null)}
        title="标签项 / 选项卡" titleEn="Option Tag" figmaId="1:218"
        description="多选或单选的标签式选择器，支持三种尺寸。点击标签切换选中状态。"
        controlGroups={[
          { label: '类型', controls: [
            { type: 'radio', label: '选择类型', options: ['single', 'multi', 'single-light'],
              value: tagType, onChange: (v) => { setTagType(v as OptionTagType); setSelectedTags([]) } },
            { type: 'radio', label: '尺寸', options: ['large', 'medium', 'small'],
              value: tagSize, onChange: (v) => setTagSize(v as OptionTagSize) },
          ]},
          { label: '状态', controls: [
            { type: 'toggle', label: '禁用', value: tagDisabled, onChange: setTagDisabled },
          ]},
        ]}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {tagOptions.map((opt) => (
            <OptionTag key={opt} type={tagType}
              state={tagDisabled ? 'disabled' : selectedTags.includes(opt) ? 'selected' : 'default'}
              size={tagSize} label={opt} onClick={() => handleTagClick(opt)} />
          ))}
        </div>
      </ComponentModal>
    </div>
  )
}
