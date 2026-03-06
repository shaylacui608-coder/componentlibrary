import { motion } from 'framer-motion'

interface Props {
  size?: number
  duration?: number
  delay?: number
  color?: string
  borderRadius?: string
}

export function BorderTrail({
  size = 60,
  duration = 3,
  delay = 0,
  color = 'rgba(0,135,255,0.6)',
  borderRadius = '8px',
}: Props) {
  return (
    <div
      style={{
        pointerEvents: 'none',
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        border: '1.5px solid transparent',
        WebkitMaskClip: 'padding-box, border-box',
        maskClip: 'padding-box, border-box',
        WebkitMaskComposite: 'source-in',
        maskComposite: 'intersect',
        WebkitMaskImage: 'linear-gradient(transparent, transparent), linear-gradient(#000, #000)',
        maskImage: 'linear-gradient(transparent, transparent), linear-gradient(#000, #000)',
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          width: size,
          aspectRatio: '1',
          offsetPath: `rect(0 auto auto 0 round ${borderRadius})`,
          background: `radial-gradient(circle, ${color} 0%, transparent 100%)`,
        }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{ repeat: Infinity, duration, delay, ease: 'linear' }}
      />
    </div>
  )
}
