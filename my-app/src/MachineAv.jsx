function cx(...classes) { return classes.filter(Boolean).join(' ') }

function MachineAvatar({ machine }) {
  const tones = {
    blue: 'bg-blue-50 text-blue-700', orange: 'bg-orange-50 text-orange-700',
    purple: 'bg-violet-50 text-violet-700', green: 'bg-emerald-50 text-emerald-700',
    red: 'bg-rose-50 text-rose-700', cyan: 'bg-cyan-50 text-cyan-700',
  }
  return <div className={cx('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold', tones[machine.tone])}>{machine.initials}</div>
}

export default MachineAvatar