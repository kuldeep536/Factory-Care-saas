const express = require('express'); 

let AddMachines = express.Router(); 


AddMachines.post("/api/machines",(req,res)=>{
      const {name , location} = req.body
      if(!name || !location){
            return res.status(400).json({
                  msg : "Invalid input "
            })
      }

      return res.status(200).json({
            msg : 'Machine added'
      })
})

module.exports = AddMachines;