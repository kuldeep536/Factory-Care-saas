function cx(...classes) { return classes.filter(Boolean).join(' ') }


function StatusBadge({ status }) {
  const styles = {
    Running: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
    Warning: 'bg-amber-50 text-amber-700 ring-amber-600/15',
    Critical: 'bg-rose-50 text-rose-700 ring-rose-600/15',
    Maintenance: 'bg-blue-50 text-blue-700 ring-blue-600/15',
  }
  const dots = {
    Running: 'bg-emerald-500',
    Warning: 'bg-amber-500',
    Critical: 'bg-rose-500',
    Maintenance: 'bg-blue-500',
  }
  return <span className={cx('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset', styles[status])}><span className={cx('h-1.5 w-1.5 rounded-full', dots[status])}/>{status}</span>
}

export default StatusBadge