// import { required } from 'joi';
// import mongoose from 'mongoose';
// const { Schema } = mongoose;

// const AddMachinesSchema = new Schema({
//    name: {
//     type: String,
//     required: true
//   },
//   location: {
//     type: String,
//     required: true
//   }
// });
  


// module.exports = mongoose.model("Machine", AddMachinesSchema);
const mongoose = require("mongoose");

const AddMachinesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Machines", AddMachinesSchema , "Machines");