  function addMachine(e) {
    e.preventDefault()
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
    setLocalMachines(prev => [item, ...prev])
    setNewMachineName('')
    setNewMachineLocation('')
    setShowAddModal(false)
    setNotice('Machine added to this demo dashboard.')
    window.setTimeout(() => setNotice(''), 3000)
  }

  export default addMachine