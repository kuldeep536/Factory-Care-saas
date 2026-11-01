// import { useState } from "react"

// //   const machines = [
// //   { id: 'MCH-001', name: 'CNC Milling Machine', category: 'CNC Machine', location: 'Production Floor A', status: 'Running', temperature: 68, vibration: 2.4, efficiency: 96, maintenance: 'Oct 21, 2026', initials: 'CN', tone: 'blue' },
// //   { id: 'MCH-002', name: 'Hydraulic Press H-40', category: 'Hydraulic Press', location: 'Production Floor B', status: 'Warning', temperature: 82, vibration: 4.8, efficiency: 74, maintenance: 'Oct 18, 2026', initials: 'HP', tone: 'orange' },
// //   { id: 'MCH-003', name: 'Conveyor Belt System', category: 'Conveyor', location: 'Assembly Line 1', status: 'Running', temperature: 51, vibration: 1.8, efficiency: 91, maintenance: 'Oct 25, 2026', initials: 'CB', tone: 'purple' },
// //   { id: 'MCH-004', name: 'Industrial Robot Arm', category: 'Robotics', location: 'Assembly Line 2', status: 'Maintenance', temperature: 0, vibration: 0, efficiency: 0, maintenance: 'In progress', initials: 'RA', tone: 'green' },
// //   { id: 'MCH-005', name: 'Air Compressor AC-12', category: 'Compressor', location: 'Utility Room', status: 'Critical', temperature: 96, vibration: 7.2, efficiency: 42, maintenance: 'Overdue 3 days', initials: 'AC', tone: 'red' },
// //   { id: 'MCH-006', name: 'Packaging Unit P-08', category: 'Packaging', location: 'Packaging Zone', status: 'Running', temperature: 63, vibration: 2.1, efficiency: 88, maintenance: 'Nov 02, 2026', initials: 'PU', tone: 'cyan' },
// // ]

// //   const [localMachines , setLocalMachines] = useState(machines)
//   async function addMachine(e) {
//     e.preventDefault()
   
    
//     // if (!newMachineName.trim() || !newMachineLocation.trim()) return
//     // const item = {
//     //   id: `MCH-${String(localMachines.length + 1).padStart(3, '0')}`,
//     //   name: newMachineName.trim(),
//     //   category: 'General Equipment',
//     //   location: newMachineLocation.trim(),
//     //   status: 'Running',
//     //   temperature: 0,
//     //   vibration: 0,
//     //   efficiency: 100,
//     //   maintenance: 'Not scheduled',
//     //   initials: newMachineName.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase(),
//     //   tone: 'blue',
//     // }
//     try{

//     const response = await fetch("http://localhost:5000/api/machines",{
//       method : "POST" , 
//       headers : { "Content-Type": "application/json"},
//       body: JSON.stringify({
//          id: `MCH-${String(localMachines.length + 1).padStart(3, '0')}`,
//        name: newMachineName.trim(),
//        category: 'General Equipment',
//        location: newMachineLocation.trim(),
//        status: 'Running',
//        temperature: 0,
//        vibration: 0,
//        efficiency: 100,
//        maintenance: 'Not scheduled',
//        initials: newMachineName.trim().split(/\s+/).map(word => word[0]).join('').slice(0, 2).toUpperCase(),
//        tone: 'blue',
//       })
//     })
//   }catch(error){
//     alert(error)
//   }

    
//     // setLocalMachines(prev => [item, ...prev])
//     setNewMachineName('')
//     setNewMachineLocation('')
//     setShowAddModal(false)
//     setNotice('Machine added to this demo dashboard.')
//     window.setTimeout(() => setNotice(''), 3000)
//   }

//   export default addMachine