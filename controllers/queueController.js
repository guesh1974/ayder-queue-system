const Queue = require("../models/Queue")
const generateQueueNumber = require("../utils/queueGenerator")

exports.createQueue = async (req, res) => {

  const queueNumber = await generateQueueNumber()

  const queue = new Queue({
    patient: req.body.patient,
    doctor: req.body.doctor,
    queueNumber
  })

  await queue.save()

  res.json(queue)
}

exports.getQueue = async (req, res) => {
  const queue = await Queue
    .find()
    .populate("patient")
    .populate("doctor")

  res.json(queue)
}