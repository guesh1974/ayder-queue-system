const Appointment = require("../models/Appointment")

exports.createAppointment = async (req, res) => {
  const appointment = new Appointment(req.body)
  await appointment.save()
  res.json(appointment)
}

exports.getAppointments = async (req, res) => {
  const appointments = await Appointment
    .find()
    .populate("patient")
    .populate("doctor")

  res.json(appointments)
}