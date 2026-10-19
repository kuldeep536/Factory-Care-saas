import {
  Activity, AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight,
  Bell, CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Clock3, Download, Factory, Gauge, LayoutDashboard, Menu,
  MoreHorizontal, Plus, Search, Settings2, ShieldCheck, SlidersHorizontal,
  Thermometer, Wrench, X, Zap, ClipboardList, ChartNoAxesCombined,
  MapPin, CircleDot, FileText, Settings, Command, Sparkles
} from 'lucide-react'




function cx(...classes) { return classes.filter(Boolean).join(' ') }
function MetricCard({ title, value, sub, icon: Icon, color, trend, trendUp = true }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-amber-50 text-amber-600',
    red: 'bg-rose-50 text-rose-600',
  }
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className={cx('flex h-11 w-11 items-center justify-center rounded-xl', colors[color])}> {Icon ? <Icon size={20} /> : null}</div>
        <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-700" aria-label={`More about ${title}`}><MoreHorizontal size={19}/></button>
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
        <h3 className="text-3xl font-extrabold tracking-tight text-slate-900">{value}</h3>
        {trend && <span className={cx('inline-flex items-center gap-0.5 text-xs font-bold', trendUp ? 'text-emerald-600' : 'text-rose-600')}>{trendUp ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {trend}</span>}
      </div>
      <p className="mt-1 text-xs text-slate-400">{sub}</p>
    </div>
  )
}
export default MetricCard