
function cx(...classes) { return classes.filter(Boolean).join(' ') }
function EfficiencyChart() {
  const values = [52, 64, 59, 72, 66, 78, 70, 84, 76, 88, 81, 93]
  const labels = ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM']
  return (
    <div>
      <div className="mb-3 flex items-center gap-4 text-xs text-slate-500"><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-600"/>Efficiency</span><span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-200"/>Target 85%</span></div>
      <div className="relative h-44">
        <div className="absolute inset-0 flex flex-col justify-between">
          {[100, 75, 50, 25, 0].map(n => <div key={n} className="flex items-center gap-3"><span className="w-7 text-right text-[10px] text-slate-400">{n}%</span><div className="h-px flex-1 border-t border-dashed border-slate-200"/></div>)}
        </div>
        <div className="absolute bottom-0 left-10 right-1 top-0 flex items-end justify-between gap-2 px-1">
          {values.map((v, i) => <div key={i} className="group relative flex h-full flex-1 items-end justify-center">
            <div className={cx('w-full max-w-5 rounded-t-md transition-all group-hover:opacity-75', v >= 85 ? 'bg-blue-600' : 'bg-blue-300')} style={{ height: `${v}%` }} title={`${v}%`}/>
          </div>)}
        </div>
      </div>
      <div className="ml-10 mt-2 flex justify-between">{labels.map(label => <span key={label} className="text-[10px] text-slate-400">{label}</span>)}</div>
    </div>
  )
}

export default  EfficiencyChart