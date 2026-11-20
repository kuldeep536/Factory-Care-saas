console.log('Server file started')

const express = require("express"); 
const cors = require("cors");
const { default: mongoose } = require("mongoose");
const app = express(); 
const PORT = 5000 ; 
require('dotenv').config(); 
const AddMachines = require("./Routes/AddMachines");

console.log("ROUTER IMPORTED SUCCESSFULLY");


app.use(cors({
      origin: ["http://localhost:5173",
            "https://factorycare-saas-2026-ii2z5clt5-kuldeeps-projects-e7c89d61.vercel.app"
      ]
}))
// Middleware: allows Express to parse JSON request bodies
app.use(express.json());
app.use(AddMachines); 



app.get("/",(req,res)=>{
    res.send("App runnig")
})

// app.post("/api/machines",(req,res)=>{
//       const {name , location} = req.body
//       if(!name || !location){
//             return res.status(400).json({
//                   msg : "Invalid input "
//             })
//       }

//       return res.status(200).json({
//             msg : 'Machine added'
//       })
// })

mongoose.connect(process.env.MONGO_URI).then(()=>{
      console.log('MongoDb connected')
      app.listen(process.env.PORT || PORT,()=>{
      console.log(`Server running at http://localhost:${PORT}`);
}); 
}) .catch((error) => {
    console.log("MongoDB connection failed:", error.message);
  });

module.exports  = app

