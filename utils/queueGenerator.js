const Queue = require("../models/Queue")

const generateQueueNumber = async () => {

  const count = await Queue.countDocuments()

  return count + 1
}

module.exports = generateQueueNumber