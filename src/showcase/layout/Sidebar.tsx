import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const nav = [
  {
    label: 'Design Tokens',
    to: '/',
  },
  {
    label: '原子组件',
    children: [
      { label: '入驻表单', to: '/atoms/form' },
      { label: '资质上传', to: '/atoms/doc-upload' },
      { label: '图片上传', to: '/atoms/photo-upload' },
      { label: '地图选址', to: '/atoms/map' },
      { label: '行单元', to: '/atoms/row' },
    ],
  },
  {
    label: '具体组件',
    children: [
      { label: '信息上传组件', to: '/specific/upload' },
      { label: '状态信息展示', to: '/specific/status' },
    ],
  },
]

export function Sidebar() {
  return (
    <nav className={styles.sidebar}>
      <div className={styles.logo}>组件库</div>
      {nav.map((section) =>
        section.to ? (
          <NavLink
            key={section.to}
            to={section.to}
            end
            className={({ isActive }) =>
              `${styles.topLink} ${isActive ? styles.active : ''}`
            }
          >
            {section.label}
          </NavLink>
        ) : (
          <div key={section.label} className={styles.group}>
            <div className={styles.groupLabel}>{section.label}</div>
            {section.children?.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )
      )}
    </nav>
  )
}
