const express = require("express"); 

const app = express(); 





//API route
app.get("/api/machines", (req, res) => {
  res.json([
    {
      id: "MCH-001",
      name: "CNC Milling Machine",
      location: "Production Floor A",
      status: "Running",
      temperature: 68,
      vibration: 2.4,
      operatingHours: 1200,
      efficiency: 96,
      lastMaintenance: "2026-10-18"
    },
    {
      id: "MCH-002",
      name: "Hydraulic Press H-40",
      location: "Production Floor B",
      status: "Warning",
      temperature: 82,
      vibration: 4.8,
      operatingHours: 2400,
      efficiency: 74,
      lastMaintenance: "2026-10-10"
    }
  ]);
});