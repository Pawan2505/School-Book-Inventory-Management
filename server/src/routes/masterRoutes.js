const express = require("express");
const controller = require("../controllers/masterController");

const router = express.Router();


// Board
router.post("/board", controller.createBoard);
router.get("/board", controller.getBoards);

// Medium
router.post("/medium", controller.createMedium);
router.get("/medium", controller.getMediums);

// Class
router.post("/class", controller.createClass);
router.get("/class", controller.getClasses);

// Academic Year
router.post("/academic-year", controller.createAcademicYear);
router.get("/academic-year", controller.getAcademicYears);

module.exports = router; 
