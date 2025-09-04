const express = require("express");
const { bhanueravatriTest } = require("../controllers/smartContractController");

const router = express.Router();

// bhanueravatri_Test API endpoint
router.route("/bhanueravatri_Test").get(bhanueravatriTest);

module.exports = router;
