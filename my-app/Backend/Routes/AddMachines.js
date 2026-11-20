console.log("ADD MACHINES ROUTER FILE LOADED");


const express = require('express'); 
let router = express.Router(); 
const Machine = require("../Models/AddMachinesSchema");


router.get("/api/machines/test", (req, res) => {
    console.log("GET request reached router!");

    res.status(200).json({
        message: "Router is working!"
    });
});

// 
router.post("/api/machines", async (req, res) => {
    console.log("POST request reached!");
    console.log("Received data:", req.body);

    try {
        const newMachine = new Machine({
            name: req.body.name,
            location: req.body.location
        });

        const savedMachine = await newMachine.save();

        res.status(201).json({
            message: "Machine added successfully",
            machine: savedMachine
        });

    } catch (error) {
        console.log("Error:", error.message);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;