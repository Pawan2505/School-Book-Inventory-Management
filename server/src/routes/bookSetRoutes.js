const express = require("express");
const controller = require("../controllers/bookSetController");

const router = express.Router();


router.post("/create", controller.createBookSet);
router.get("/", controller.getBookSets);
router.get("/:id", controller.getBookSetDetails);
router.put("/:id", controller.updateBookSet);
router.delete("/:id", controller.deleteBookSet);

module.exports = router;
