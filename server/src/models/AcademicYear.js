const mongoose = require("mongoose");

const yearSchema = new mongoose.Schema({
  year_range: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("AcademicYear", yearSchema);
