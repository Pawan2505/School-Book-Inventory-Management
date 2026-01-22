const express = require("express");
const controller = require("../controllers/masterController");

const router = express.Router();

/* ===================== BOARD ===================== */
router.post("/board", controller.createBoard);
router.get("/board", controller.getBoards);
router.put("/board/:id", controller.updateBoard);
router.delete("/board/:id", controller.deleteBoard);

/* ===================== MEDIUM ===================== */
router.post("/medium", controller.createMedium);
router.get("/medium", controller.getMediums);
router.put("/medium/:id", controller.updateMedium);
router.delete("/medium/:id", controller.deleteMedium);

/* ===================== CLASS ===================== */
router.post("/class", controller.createClass);
router.get("/class", controller.getClasses);
router.put("/class/:id", controller.updateClass);
router.delete("/class/:id", controller.deleteClass);

/* ===================== ACADEMIC YEAR ===================== */
router.post("/academic-year", controller.createAcademicYear);
router.get("/academic-year", controller.getAcademicYears);
router.put("/academic-year/:id", controller.updateAcademicYear);
router.delete("/academic-year/:id", controller.deleteAcademicYear);


module.exports = router;
