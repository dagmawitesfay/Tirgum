const express = require("express");
const sampleController = require("../controllers/sample");
 const { ensureGuest } = require("../middleware/auth");
const router = express.Router();

router.get("/sample", sampleController.guestSamplePage);


module.exports = router;