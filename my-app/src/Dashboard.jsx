import { useMemo, useState, useEffect } from 'react'
import StatusChart from './StatusChart'
import EfficiencyChart from './EfficiencyChart'
import StatusBadge from './StatusBadge'
import MachineAvatar from './MachineAv'
import MetricCard from './MetricCard'
// import addMachine from './AddNewMachine'
import useMetricData from './MetricCardData.jsx'



import {
  Activity, AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight,
  Bell, CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Clock3, Download, Factory, Gauge, LayoutDashboard, Menu,
  MoreHorizontal, Plus, Search, Settings2, ShieldCheck, SlidersHorizontal,
  Thermometer, Wrench, X, Zap, ClipboardList, ChartNoAxesCombined,
  MapPin, CircleDot, FileText, Settings, Command, Sparkles
} from 'lucide-react'
  
const machines = [
  { id: 'MCH-001', name: 'CNC Milling Machine', category: 'CNC Machine', location: 'Production Floor A', status: 'Running', temperature: 68, vibration: 2.4, efficiency: 96, maintenance: 'Oct 21, 2026', initials: 'CN', tone: 'blue' },
  { id: 'MCH-002', name: 'Hydraulic Press H-40', category: 'Hydraulic Press', location: 'Production Floor B', status: 'Warning', temperature: 82, vibration: 4.8, efficiency: 74, maintenance: 'Oct 18, 2026', initials: 'HP', tone: 'orange' },
  { id: 'MCH-003', name: 'Conveyor Belt System', category: 'Conveyor', location: 'Assembly Line 1', status: 'Running', temperature: 51, vibration: 1.8, efficiency: 91, maintenance: 'Oct 25, 2026', initials: 'CB', tone: 'purple' },
  { id: 'MCH-004', name: 'Industrial Robot Arm', category: 'Robotics', location: 'Assembly Line 2', status: 'Maintenance', temperature: 0, vibration: 0, efficiency: 0, maintenance: 'In progress', initials: 'RA', tone: 'green' },
  { id: 'MCH-005', name: 'Air Compressor AC-12', category: 'Compressor', location: 'Utility Room', status: 'Critical', temperature: 96, vibration: 7.2, efficiency: 42, maintenance: 'Overdue 3 days', initials: 'AC', tone: 'red' },
  { id: 'MCH-006', name: 'Packaging Unit P-08', category: 'Packaging', location: 'Packaging Zone', status: 'Running', temperature: 63, vibration: 2.1, efficiency: 88, maintenance: 'Nov 02, 2026', initials: 'PU', tone: 'cyan' },
]
const API_URL = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://factory-saas-backendd.onrender.com";

const activityItems = [
  { title: 'Temperature threshold exceeded', detail: 'Air Compressor AC-12 · Utility Room', time: '10:42 AM', type: 'critical' },
  { title: 'Preventive maintenance started', detail: 'Industrial Robot Arm · Assembly Line 2', time: '09:18 AM', type: 'maintenance' },
  { title: 'Inspection completed successfully', detail: 'CNC Milling Machine · Production Floor A', time: '08:56 AM', type: 'success' },
  { title: 'Vibration warning detected', detail: 'Hydraulic Press H-40 · Production Floor B', time: 'Yesterday', type: 'warning' },
]

const navGroups = [
  { label: 'WORKSPACE', items: [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Machines', icon: Factory, count: '24' },
    { label: 'Maintenance', icon: Wrench, count: '6' },
    { label: 'Work Orders', icon: ClipboardList, count: '3' },
  ]},
  { label: 'ANALYTICS', items: [
    { label: 'Reports', icon: ChartNoAxesCombined },
  ]},
  { label: 'PREFERENCES', items: [
    { label: 'Settings', icon: Settings },
  ]},
]

function cx(...classes) { return classes.filter(Boolean).join(' ') }







function Dashboard() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All status')
  const [showAll, setShowAll] = useState(false)
  const [selectedMachine, setSelectedMachine] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [newMachineName, setNewMachineName] = useState('')
  const [newMachineLocation, setNewMachineLocation] = useState('')
  const [localMachines, setLocalMachines] = useState(machines)
  const [notice, setNotice] = useState('')
  // import addMachine from './AddNewMachine'
const {data} = useMetricData()
     useEffect(() => {
  async function fetchMachines() {
    try {
      const response = await fetch(
        `${API_URL}/api/machines`
      )

      if (!response.ok) {
        throw new Error("Failed to fetch machines")
      }

      const data = await response.json()

      setLocalMachines(data)
    } catch (error) {
      console.error("Error fetching machines:", error)
    }
  }

  fetchMachines()
}, [])

async function addMachine(e) {
    e.preventDefault()
   
    console.log('Function running')
    if (!newMachineName.trim() || !newMachineLocation.trim()) return
    const item = {
      id: `MCH-${String(localMachines.length + 1).padStart(3, '0')}`,
      name: newMachineName.trim(),
      category: 'General Equipment',
      location: newMachineLocation.trim(),
      status: 'Running',
      temperature: 0,
      vibration: 0,
      efficiency: 100,
      maintenance: 'Not scheduled',
      initials: newMachineName.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase(),
      tone: 'blue',
    }
    try{
     console.log('Function reached here')
    const response = await fetch(`${API_URL}/api/machines`,{
      method : "POST" , 
      headers : { "Content-Type": "application/json"},
      body: JSON.stringify(item)
    })
    
     console.log("3. Response received");
        console.log("Status:", response.status);
        console.log("Response OK:", response.ok);


   if (!response.ok) {
      throw new Error('Failed to add machine');
    }else{
      console.log('Run well')
    }


    
    const savedMachine = await response.json();
setLocalMachines(prev => [savedMachine, ...prev]);
    setNewMachineName('')
    setNewMachineLocation('')
    setShowAddModal(false)
    setNotice('Machine added to this demo dashboard.')
    window.setTimeout(() => setNotice(''), 3000)
     
  }
catch (error) {
    console.error(error);
    setNotice(error.message || 'Unable to add machine.');
  }
}
  
const metricIcons = {
 TotalMachines : Factory,
  MachinesRunning: Activity,
  MaintenanceRequired:Wrench,
  AverageEfficiency:Gauge,
}
  
  const filteredMachines = useMemo(() => localMachines.filter(machine => {
    const matchesQuery = `${machine.id} ${machine.name} ${machine.location} ${machine.category}`.toLowerCase().includes(query.toLowerCase())
    const matchesStatus = statusFilter === 'All status' || machine.status === statusFilter
    return matchesQuery && matchesStatus
  }), [localMachines, query, statusFilter])

  const displayedMachines = showAll ? filteredMachines : filteredMachines.slice(0, 5)



  const pageTitle = activeNav === 'Overview' ? 'Good morning, Alex 👋' : activeNav
  const pageSubtitle = activeNav === 'Overview' ? "Here's what's happening across your factory today." : `Your factory ${activeNav.toLowerCase()} workspace at a glance.`

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800">
      {mobileNavOpen && <button className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation overlay"/>}
      <aside className={cx('fixed inset-y-0 left-0 z-40 flex w-[258px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0', mobileNavOpen ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex h-[82px] items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20"><Factory size={21}/></div>
            <div><div className="font-extrabold tracking-tight text-slate-900">Factory<span className="text-blue-600">Care</span></div><div className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Operations platform</div></div>
          </div>
          <button className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 lg:hidden" onClick={() => setMobileNavOpen(false)}><X size={18}/></button>
        </div>

        <div className="px-4 pt-5">
          <button className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-blue-200">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm"><Factory size={17}/></div>
            <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-slate-800">Acme Manufacturing</p><p className="mt-0.5 text-[11px] text-slate-400">Main facility</p></div>
            <ChevronDown size={15} className="text-slate-400"/>
          </button>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navGroups.map(group => <div key={group.label}>
            <p className="mb-2 px-3 text-[10px] font-extrabold tracking-[0.16em] text-slate-400">{group.label}</p>
            <div className="space-y-1">
              {group.items.map(item => {
                const Icon = item.icon
                const active = activeNav === item.label
                return <button key={item.label} onClick={() => { setActiveNav(item.label); setMobileNavOpen(false) }} className={cx('group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition', active ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800')}>
                  <Icon size={18} className={active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}/><span className="flex-1 text-left">{item.label}</span>
                  {item.count && <span className={cx('rounded-md px-2 py-0.5 text-[10px] font-bold', active ? 'bg-white text-blue-600' : 'bg-slate-100 text-slate-500')}>{item.count}</span>}
                  {active && <span className="h-5 w-0.5 rounded-full bg-blue-600"/>}
                </button>
              })}
            </div>
          </div>)}
        </nav>

        <div className="p-4">
          <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-4 text-white">
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full border-[14px] border-white/5"/>
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Sparkles size={17}/></div>
            <p className="relative mt-3 text-sm font-bold">Need a hand?</p>
            <p className="relative mt-1 text-xs leading-5 text-slate-400">Explore tips to keep your operations running smoothly.</p>
            <button className="relative mt-3 flex items-center gap-1.5 text-xs font-bold text-blue-300 hover:text-white" onClick={() => setNotice('Help center is a placeholder in this UI demo.')}>Visit help center <ArrowRight size={13}/></button>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-xs font-bold text-white">AK</div>
            <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-slate-800">Alex Kim</p><p className="mt-0.5 truncate text-[11px] text-slate-400">Plant administrator</p></div>
            <MoreHorizontal size={18} className="text-slate-400"/>
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-[258px]">
        <header className="sticky top-0 z-20 flex h-[74px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7 xl:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileNavOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Open navigation"><Menu size={20}/></button>
            <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex"><span>Workspace</span><ChevronRight size={13}/><span className="font-semibold text-slate-700">{activeNav}</span></div>
            <div className="sm:hidden text-sm font-bold text-slate-800">FactoryCare</div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative hidden md:block">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search machines..." className="h-10 w-56 rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-12 text-xs outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"/>
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">⌘ K</kbd>
            </div>
            <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50" onClick={() => setNotice('You’re all caught up on notifications.')} aria-label="Notifications"><Bell size={18}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500"/></button>
            <div className="hidden h-8 w-px bg-slate-200 sm:block"/>
            <button className="flex items-center gap-2 rounded-xl p-1.5 pr-0.5 transition hover:bg-slate-50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-[10px] font-bold text-white sm:hidden">AK</div>
              <div className="hidden text-right sm:block"><p className="text-xs font-bold text-slate-800">Alex Kim</p><p className="text-[10px] text-slate-400">Administrator</p></div>
              <ChevronDown size={14} className="hidden text-slate-400 sm:block"/>
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 xl:px-9 xl:py-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><div className="mb-2 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500"/><span className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-700">All systems operational</span></div><h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px]">{pageTitle}</h1><p className="mt-1.5 text-sm text-slate-500">{pageSubtitle}</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => setNotice('Export is a UI placeholder; no data is sent or downloaded.')} className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-600 shadow-sm transition hover:bg-slate-50"><Download size={15}/> <span className="hidden sm:inline">Export report</span><span className="sm:hidden">Export</span></button>
              <button onClick={() => setShowAddModal(true)} className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-3.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"><Plus size={16}/> Add machine</button>
            </div>
          </div>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {data.map((item) => (
    <MetricCard
      key={item.id}
      title={item.title}
      value={item.value}
      sub={item.sub}
      icon={metricIcons[item.title.split(" ").join("")]}
      color={item.color}
      trend={item.trend}
      trendUp={item.trendUp}
    />
  ))}
           
           

          </section>

          <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.05fr_1.55fr]">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6">
              <div className="flex items-start justify-between"><div><h2 className="text-base font-extrabold text-slate-900">Machine status</h2><p className="mt-1 text-xs text-slate-400">Live overview across your facility</p></div><button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50"><MoreHorizontal size={18}/></button></div>
              <div className="mt-7"><StatusChart /></div>
              <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><div className="flex items-center gap-2 text-xs font-semibold text-slate-600"><ShieldCheck size={16} className="text-emerald-600"/> Equipment health score</div><span className="text-sm font-extrabold text-emerald-600">92.4%</span></div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-base font-extrabold text-slate-900">Operational efficiency</h2><p className="mt-1 text-xs text-slate-400">Average machine performance today</p></div><button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-600 hover:bg-slate-50">Today <ChevronDown size={13}/></button></div>
              <div className="mt-5 flex items-end gap-3"><span className="text-3xl font-extrabold tracking-tight text-slate-900">84.6%</span><span className="mb-1 inline-flex items-center gap-1 text-xs font-bold text-emerald-600"><ArrowUpRight size={14}/> 5.2%</span><span className="mb-1 text-xs text-slate-400">vs. last week</span></div>
              <div className="mt-5"><EfficiencyChart/></div>
              <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-4">
                <div className="px-2"><p className="text-[10px] text-slate-400">Target</p><p className="mt-1 text-sm font-extrabold text-slate-800">85%</p></div>
                <div className="px-4"><p className="text-[10px] text-slate-400">Downtime</p><p className="mt-1 text-sm font-extrabold text-slate-800">1h 24m</p></div>
                <div className="px-4"><p className="text-[10px] text-slate-400">Utilization</p><p className="mt-1 text-sm font-extrabold text-slate-800">91.8%</p></div>
              </div>
            </div>
          </section>

          <section className="mt-5 grid grid-cols-1 gap-5 2xl:grid-cols-[1.7fr_1fr]">
            <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40">
              <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div><h2 className="text-base font-extrabold text-slate-900">Machine overview</h2><p className="mt-1 text-xs text-slate-400">Monitor status and performance of your equipment</p></div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative md:hidden"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..." className="h-9 w-36 rounded-lg border border-slate-200 pl-8 pr-2 text-xs outline-none focus:border-blue-300"/></div>
                  <div className="relative"><SlidersHorizontal size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"/><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="h-9 appearance-none rounded-lg border border-slate-200 bg-white pl-8 pr-7 text-xs font-semibold text-slate-600 outline-none focus:border-blue-300"><option>All status</option><option>Running</option><option>Warning</option><option>Critical</option><option>Maintenance</option></select><ChevronDown size={12} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"/></div>
                  <button onClick={() => { setQuery(''); setStatusFilter('All status') }} className="h-9 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-500 hover:bg-slate-50">Reset</button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] border-collapse text-left">
                  <thead><tr className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-[0.08em] text-slate-400"><th className="px-6 py-3.5">Machine</th><th className="px-4 py-3.5">Status</th><th className="px-4 py-3.5">Temperature</th><th className="px-4 py-3.5">Efficiency</th><th className="px-4 py-3.5">Last maintenance</th><th className="px-4 py-3.5"></th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    {displayedMachines.map(machine => <tr key={machine.id} className="transition hover:bg-slate-50/70">
                      <td className="px-6 py-4"><button className="flex items-center gap-3 text-left" onClick={() => setSelectedMachine(machine)}><MachineAvatar machine={machine}/><span><span className="block whitespace-nowrap text-xs font-bold text-slate-800">{machine.name}</span><span className="mt-1 block text-[10px] text-slate-400">{machine.id} <span className="mx-1">·</span> {machine.location}</span></span></button></td>
                      <td className="px-4 py-4"><StatusBadge status={machine.status}/></td>
                      <td className="px-4 py-4"><span className={cx('inline-flex items-center gap-1.5 text-xs font-bold', machine.temperature >= 90 ? 'text-rose-600' : machine.temperature >= 80 ? 'text-amber-600' : 'text-slate-700')}><Thermometer size={14}/>{machine.temperature ? `${machine.temperature}°C` : '—'}</span></td>
                      <td className="px-4 py-4"><div className="flex items-center gap-2"><div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-100"><div className={cx('h-full rounded-full', machine.efficiency < 50 ? 'bg-rose-500' : machine.efficiency < 80 ? 'bg-amber-500' : 'bg-emerald-500')} style={{width: `${machine.efficiency}%`}}/></div><span className="text-xs font-bold text-slate-700">{machine.efficiency ? `${machine.efficiency}%` : '—'}</span></div></td>
                      <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">{machine.maintenance}</td>
                      <td className="px-4 py-4"><button onClick={() => setSelectedMachine(machine)} className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-blue-600" aria-label={`View ${machine.name}`}><ChevronRight size={16}/></button></td>
                    </tr>)}
                    {displayedMachines.length === 0 && <tr><td colSpan="6" className="px-6 py-12 text-center text-sm text-slate-400">No machines match your search.</td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><p className="text-xs text-slate-400">Showing <span className="font-bold text-slate-600">{displayedMachines.length}</span> of <span className="font-bold text-slate-600">{filteredMachines.length}</span> machines</p><button onClick={() => setShowAll(v => !v)} className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700">{showAll ? 'Show less' : 'View all machines'} <ArrowRight size={14}/></button></div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border metriborder-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6">
                <div className="flex items-start justify-between"><div><h2 className="text-base font-extrabold text-slate-900">Maintenance schedule</h2><p className="mt-1 text-xs text-slate-400">Upcoming service and inspections</p></div><button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50"><MoreHorizontal size={18}/></button></div>
                <div className="mt-5 space-y-4">
                  {[
                    { day: '18', month: 'OCT', title: 'Hydraulic press inspection', machine: 'Hydraulic Press H-40', color: 'orange', tag: 'Due soon' },
                    { day: '21', month: 'OCT', title: 'CNC spindle lubrication', machine: 'CNC Milling Machine', color: 'blue', tag: 'Scheduled' },
                    { day: '25', month: 'OCT', title: 'Conveyor belt alignment', machine: 'Conveyor Belt System', color: 'purple', tag: 'Scheduled' },
                  ].map(item => <div key={item.title} className="flex gap-3"><div className={cx('flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl', item.color === 'orange' ? 'bg-amber-50 text-amber-700' : item.color === 'blue' ? 'bg-blue-50 text-blue-700' : 'bg-violet-50 text-violet-700')}><span className="text-base font-extrabold leading-none">{item.day}</span><span className="mt-1 text-[9px] font-extrabold tracking-wider">{item.month}</span></div><div className="min-w-0 flex-1 border-b border-slate-100 pb-4"><p className="truncate text-xs font-bold text-slate-800">{item.title}</p><p className="mt-1 truncate text-[10px] text-slate-400">{item.machine}</p><span className={cx('mt-2 inline-flex rounded-md px-2 py-1 text-[9px] font-bold', item.tag === 'Due soon' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500')}>{item.tag}</span></div></div>)}
                </div>
                <button onClick={() => setActiveNav('Maintenance')} className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">View maintenance plan <ArrowRight size={14}/></button>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-6">
                <div className="flex items-start justify-between"><div><h2 className="text-base font-extrabold text-slate-900">Recent activity</h2><p className="mt-1 text-xs text-slate-400">Latest updates from your factory</p></div><button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50"><MoreHorizontal size={18}/></button></div>
                <div className="mt-5 space-y-5">
                  {activityItems.slice(0, 3).map((item, index) => <div key={item.title} className="flex gap-3"><div className={cx('relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full', item.type === 'critical' ? 'bg-rose-50 text-rose-600' : item.type === 'maintenance' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600')}>{item.type === 'critical' ? <AlertTriangle size={15}/> : item.type === 'maintenance' ? <Wrench size={15}/> : <CheckCircle2 size={15}/>} {index < 2 && <span className="absolute left-1/2 top-8 h-7 w-px -translate-x-1/2 bg-slate-100"/>}</div><div className="min-w-0 flex-1"><p className="text-xs font-bold leading-5 text-slate-800">{item.title}</p><p className="mt-0.5 text-[10px] leading-4 text-slate-400">{item.detail}</p><p className="mt-1.5 text-[10px] font-semibold text-slate-400">{item.time}</p></div></div>)}
                </div>
                <button onClick={() => setNotice('Activity history is a placeholder in this UI demo.')} className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50">View activity log <ArrowRight size={14}/></button>
              </div>
            </div>
          </section>

          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200/80 py-5 text-[10px] text-slate-400 sm:flex-row sm:items-center"><p>© 2026 FactoryCare. Built for smarter factory operations.</p><div className="flex items-center gap-4"><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> Demo data</span><button className="hover:text-slate-600" onClick={() => setNotice('Documentation is a placeholder in this UI demo.')}>Documentation</button><button className="hover:text-slate-600" onClick={() => setNotice('Privacy page is a placeholder in this UI demo.')}>Privacy</button></div></footer>
        </div>
      </main>

      {notice && <div className="fixed bottom-5 right-5 z-[70] flex max-w-sm items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl"><CheckCircle2 size={17} className="shrink-0 text-emerald-400"/><span>{notice}</span><button onClick={() => setNotice('')} className="ml-1 text-slate-400 hover:text-white"><X size={15}/></button></div>}

      {selectedMachine && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm" onClick={() => setSelectedMachine(null)}>
        <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="flex items-start justify-between"><div className="flex items-center gap-3"><MachineAvatar machine={selectedMachine}/><div><h2 className="text-lg font-extrabold text-slate-900">{selectedMachine.name}</h2><p className="mt-1 text-xs text-slate-400">{selectedMachine.id} · {selectedMachine.category}</p></div></div><button onClick={() => setSelectedMachine(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18}/></button></div>
          <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 p-4"><span className="text-sm font-semibold text-slate-600">Current status</span><StatusBadge status={selectedMachine.status}/></div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{[{label:'Temperature', value:selectedMachine.temperature ? `${selectedMachine.temperature}°C` : '—', icon:Thermometer},{label:'Vibration',value:selectedMachine.vibration ? `${selectedMachine.vibration} mm/s` : '—',icon:Activity},{label:'Efficiency',value:selectedMachine.efficiency ? `${selectedMachine.efficiency}%` : '—',icon:Gauge}].map(item => <div key={item.label} className="rounded-xl border border-slate-100 p-3"><item.icon size={17} className="text-blue-600"/><p className="mt-3 text-[10px] text-slate-400">{item.label}</p><p className="mt-1 text-sm font-extrabold text-slate-800">{item.value}</p></div>)}</div>
          <div className="mt-4 rounded-xl border border-slate-100 p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Location</p><p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800"><MapPin size={15} className="text-slate-400"/>{selectedMachine.location}</p><p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Last maintenance</p><p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800"><CalendarDays size={15} className="text-slate-400"/>{selectedMachine.maintenance}</p></div>
          <button onClick={() => setSelectedMachine(null)} className="mt-5 w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700">Done</button>
        </div>
      </div>}

      {showAddModal && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm" onClick={() => setShowAddModal(false)}>
        <form onSubmit={addMachine} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="flex items-start justify-between"><div><h2 className="text-lg font-extrabold text-slate-900">Add a machine</h2><p className="mt-1 text-xs text-slate-400">Add a sample machine to the local dashboard.</p></div><button type="button" onClick={() => setShowAddModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18}/></button></div>
          <label className="mt-5 block text-xs font-bold text-slate-700">Machine name</label><input value={newMachineName} onChange={e => setNewMachineName(e.target.value)} required placeholder="e.g. CNC Milling Machine" className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50"/>
          <label className="mt-4 block text-xs font-bold text-slate-700">Factory location</label><input value={newMachineLocation} onChange={e => setNewMachineLocation(e.target.value)} required placeholder="e.g. Production Floor A" className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-50"/>
          <div className="mt-5 flex gap-2"><button type="button" onClick={() => setShowAddModal(false)} className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700">Add machine</button></div>
        </form>
      </div>}
    </div>
    
  )
}

export default Dashboard
