interface StatusBarProps {
  label: string
  value: number
  color: string
  bgColor: string
  icon: string
}

export default function StatusBar({ label, value, color, bgColor, icon }: StatusBarProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-600 flex items-center gap-1">
          <span>{icon}</span>
          {label}
        </span>
        <span className="text-xs font-bold text-gray-700">{Math.round(value)}%</span>
      </div>
      <div className={`w-full h-3 rounded-full ${bgColor} overflow-hidden`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}