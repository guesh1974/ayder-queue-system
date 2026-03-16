const mongoose = require("mongoose")

const doctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department"
  },
  availableDays: [String]
})

module.exports = mongoose.model("Doctor", doctorSchema)