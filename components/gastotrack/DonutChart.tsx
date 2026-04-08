'use client'

const RADIUS = 68
const STROKE = 20
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const CX = 100
const CY = 100

export interface DonutSegment {
  category: string
  value: number
  color: string
}

export default function DonutChart({
  segments,
  total,
  label,
}: {
  segments: DonutSegment[]
  total: number
  label: string
}) {
  let cumulativePct = 0

  return (
    <div className="relative flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-52 h-52 -rotate-90">
        {/* Background track */}
        <circle
          cx={CX} cy={CY} r={RADIUS}
          fill="none"
          stroke="#E3E9EE"
          strokeWidth={STROKE}
        />
        {segments.map((seg, i) => {
          const pct = total > 0 ? seg.value / total : 0
          const dash = pct * CIRCUMFERENCE
          const gap = CIRCUMFERENCE - dash
          const rotation = cumulativePct * 360
          cumulativePct += pct
          return (
            <circle
              key={i}
              cx={CX} cy={CY} r={RADIUS}
              fill="none"
              stroke={seg.color}
              strokeWidth={STROKE}
              strokeDasharray={`${dash} ${gap}`}
              strokeLinecap="butt"
              transform={`rotate(${rotation}, ${CX}, ${CY})`}
            />
          )
        })}
      </svg>
      {/* Center label */}
      <div className="absolute flex flex-col items-center">
        <span className="text-xs text-[#575c60] font-medium">Total</span>
        <span className="text-xl font-bold text-[#2a2f32] leading-tight">{label}</span>
      </div>
    </div>
  )
}
