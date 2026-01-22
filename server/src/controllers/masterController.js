const Board = require("../models/Board");
const Medium = require("../models/Medium");
const ClassModel = require("../models/Class");
const AcademicYear = require("../models/AcademicYear");

/* ===================== BOARD ===================== */

// CREATE BOARD
exports.createBoard = async (req, res) => {
  try {
    const board = await Board.create(req.body);
    res.status(201).json({
      message: "Board created successfully",
      data: board
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create board",
      error: error.message
    });
  }
};

// GET BOARDS
exports.getBoards = async (req, res) => {
  try {
    const boards = await Board.find();
    res.status(200).json({
      message: "Boards fetched successfully",
      data: boards
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch boards",
      error: error.message
    });
  }
};

// UPDATE BOARD
exports.updateBoard = async (req, res) => {
  try {
    const board = await Board.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({
      message: "Board updated successfully",
      data: board
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update board",
      error: error.message
    });
  }
};

// DELETE BOARD
exports.deleteBoard = async (req, res) => {
  try {
    await Board.findByIdAndDelete(req.params.id);
    res.json({ message: "Board deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete board",
      error: error.message
    });
  }
};

/* ===================== MEDIUM ===================== */

// CREATE MEDIUM
exports.createMedium = async (req, res) => {
  try {
    const medium = await Medium.create(req.body);
    res.status(201).json({
      message: "Medium created successfully",
      data: medium
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create medium",
      error: error.message
    });
  }
};

// GET MEDIUMS
exports.getMediums = async (req, res) => {
  try {
    const mediums = await Medium.find();
    res.status(200).json({
      message: "Mediums fetched successfully",
      data: mediums
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch mediums",
      error: error.message
    });
  }
};

// UPDATE MEDIUM
exports.updateMedium = async (req, res) => {
  try {
    const medium = await Medium.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({
      message: "Medium updated successfully",
      data: medium
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update medium",
      error: error.message
    });
  }
};

// DELETE MEDIUM
exports.deleteMedium = async (req, res) => {
  try {
    await Medium.findByIdAndDelete(req.params.id);
    res.json({ message: "Medium deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete medium",
      error: error.message
    });
  }
};

/* ===================== CLASS ===================== */

// CREATE CLASS
exports.createClass = async (req, res) => {
  try {
    const classData = await ClassModel.create(req.body);
    res.status(201).json({
      message: "Class created successfully",
      data: classData
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create class",
      error: error.message
    });
  }
};

// GET CLASSES
exports.getClasses = async (req, res) => {
  try {
    const classes = await ClassModel.find();
    res.status(200).json({
      message: "Classes fetched successfully",
      data: classes
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch classes",
      error: error.message
    });
  }
};

// UPDATE CLASS
exports.updateClass = async (req, res) => {
  try {
    const classData = await ClassModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({
      message: "Class updated successfully",
      data: classData
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update class",
      error: error.message
    });
  }
};

// DELETE CLASS
exports.deleteClass = async (req, res) => {
  try {
    await ClassModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete class",
      error: error.message
    });
  }
};

/* ===================== ACADEMIC YEAR ===================== */

// CREATE
exports.createAcademicYear = async (req, res) => {
  try {
    const year = await AcademicYear.create(req.body);
    res.status(201).json({
      message: "Academic Year created successfully",
      data: year
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL
exports.getAcademicYears = async (req, res) => {
  try {
    const years = await AcademicYear.find();
    res.json({ data: years });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// UPDATE ACADEMIC YEAR
exports.updateAcademicYear = async (req, res) => {
  try {
    const updated = await AcademicYear.findByIdAndUpdate(
      req.params.id,
      { year_range: req.body.year_range },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Academic Year not found" });
    }

    res.status(200).json({
      message: "Academic Year updated successfully",
      data: updated
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE ACADEMIC YEAR
exports.deleteAcademicYear = async (req, res) => {
  try {
    await AcademicYear.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Academic Year deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};