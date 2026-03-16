const mongoose = require("mongoose")

const patientSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  phone: String,
  gender: String,
  dateOfBirth: Date,
  cardNumber: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Patient", patientSchema)