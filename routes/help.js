const express = require("express");
const helpController = require("../controllers/help");
 const { ensureAuth, ensureGuest } = require("../middleware/auth");
const router = express.Router();

router.get("/helporganization", ensureAuth, helpController.helpOrganization);
router.get("/helporganization/:id" , ensureAuth, helpController.getDetailOrganization)
module.exports = router;