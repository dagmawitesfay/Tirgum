const mongoose = require("mongoose");
const sampleLetterSchema = new mongoose.Schema({
  letter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Help', 
    required: true
  }
});

module.exports = mongoose.model("SampleLetter", sampleLetterSchema);