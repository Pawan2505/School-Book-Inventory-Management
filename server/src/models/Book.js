const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  book_name: String,
  subject: String,
  publisher: String
});

module.exports = mongoose.model("Book", bookSchema);
