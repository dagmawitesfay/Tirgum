const SampleLetter = require("../models/SampleLetter")
const Help = require("../models/Help")

module.exports = {
  guestSamplePage: async (req, res) => {
    try {
    const sampleLetter = await SampleLetter.find().populate('letter');
    // A few help organizations to show on the sample page
    const organization = await Help.find().limit(3).lean();
      return res.render("sampleLetter.ejs", {
        sampleLetter,
        organization,
      });
    } catch (error) {
     res.status(500).send("Unable to load sample letter")

    }
  } 
};
