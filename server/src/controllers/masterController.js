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

/* ===================== ACADEMIC YEAR ===================== */

// CREATE ACADEMIC YEAR
exports.createAcademicYear = async (req, res) => {
  try {
    const year = await AcademicYear.create(req.body);
    res.status(201).json({
      message: "Academic year created successfully",
      data: year
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create academic year",
      error: error.message
    });
  }
};

// GET ACADEMIC YEARS
exports.getAcademicYears = async (req, res) => {
  try {
    const years = await AcademicYear.find();
    res.status(200).json({
      message: "Academic years fetched successfully",
      data: years
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch academic years",
      error: error.message
    });
  }
};
