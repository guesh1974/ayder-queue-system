const mongoose = require("mongoose")

const queueSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient"
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor"
  },
  queueNumber: Number,
  status: {
    type: String,
    enum: ["waiting", "serving", "done"],
    default: "waiting"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Queue", queueSchema)