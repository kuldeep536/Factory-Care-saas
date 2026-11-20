function StatusChart() {
  const segments = [
    { label: 'Running', count: 18, color: '#10b981', percent: 75 },
    { label: 'Warning', count: 3, color: '#f59e0b', percent: 12.5 },
    { label: 'Critical', count: 1, color: '#f43f5e', percent: 4.2 },
    { label: 'Maintenance', count: 2, color: '#3b82f6', percent: 8.3 },
  ]
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
      <div className="relative mx-auto flex h-44 w-44 shrink-0 items-center justify-center rounded-full sm:mx-0" style={{ background: 'conic-gradient(#10b981 0% 75%, #f59e0b 75% 87.5%, #f43f5e 87.5% 91.7%, #3b82f6 91.7% 100%)' }}>
        <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
          <span className="text-3xl font-extrabold tracking-tight text-slate-900">24</span>
          <span className="mt-0.5 text-xs font-medium text-slate-400">Total machines</span>
        </div>
      </div>
      <div className="flex-1 space-y-4">
        {segments.map(item => <div key={item.label} className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }}/><span className="text-sm text-slate-600">{item.label}</span></div>
          <div className="flex items-center gap-3"><div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-slate-100 sm:block"><div className="h-full rounded-full" style={{ width: `${item.percent}%`, backgroundColor: item.color }}/></div><span className="w-5 text-right text-sm font-bold text-slate-800">{item.count}</span></div>
        </div>)}
        
      </div>
    </div>
  )
}

export default StatusChart