import { useReveal } from '../hooks/useReveal'

export default function Reveal({ children, as: Tag = 'div', className = '', style }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} style={style}>
      {children}
    </Tag>
  )
}
