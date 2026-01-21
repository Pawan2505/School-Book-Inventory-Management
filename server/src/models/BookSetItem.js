const mongoose = require("mongoose");

const bookSetItemSchema = new mongoose.Schema({
  book_set_id: { 
    type: mongoose.Schema.Types.ObjectId,
     ref: "BookSet" 
    },
  book_id: { 
    type: mongoose.Schema.Types.ObjectId,
     ref: "Book" 
    },
  quantity: Number
});

module.exports = mongoose.model("BookSetItem", bookSetItemSchema);
